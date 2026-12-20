// Browser passkey UI for SecureShop's Ed25519 passkey endpoints.
// The private key stays in this browser; only the public key and signatures go to the server.
(function () {
    const enrollBtn = document.getElementById("passkeyEnrollBtn");
    const loginForm = document.getElementById("passkeyLoginForm");
    const statusEl = document.getElementById("passkeyStatus");

    function setStatus(message) {
        if (statusEl) {
            statusEl.textContent = message;
        }
    }

    function bytesToBase64Url(buffer) {
        const bytes = new Uint8Array(buffer);
        let binary = "";
        for (let i = 0; i < bytes.length; i += 1) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    }

    function derToPem(buffer) {
        const bytes = new Uint8Array(buffer);
        let binary = "";
        for (let i = 0; i < bytes.length; i += 1) {
            binary += String.fromCharCode(bytes[i]);
        }
        const lines = btoa(binary).match(/.{1,64}/g) || [];
        return "-----BEGIN PUBLIC KEY-----\n" + lines.join("\n") + "\n-----END PUBLIC KEY-----";
    }

    function storageKey(username) {
        return "secureshop_passkey_" + username.toLowerCase();
    }

    async function enroll() {
        if (!window.crypto || !crypto.subtle || !crypto.subtle.generateKey) {
            setStatus("This browser does not support Ed25519 passkeys.");
            return;
        }
        try {
            const keyPair = await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
            const publicDer = await crypto.subtle.exportKey("spki", keyPair.publicKey);
            const privateJwk = await crypto.subtle.exportKey("jwk", keyPair.privateKey);
            const username = enrollBtn.dataset.username || "";
            const csrf = enrollBtn.dataset.csrf || "";
            const response = await fetch("/auth/passkey/enroll", {
                method: "POST",
                headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
                body: JSON.stringify({ public_key_pem: derToPem(publicDer) })
            });
            const result = await response.json().catch(function () { return {}; });
            if (!response.ok) {
                setStatus(result.error || "Passkey enrollment failed.");
                return;
            }
            localStorage.setItem(storageKey(username), JSON.stringify({
                credentialId: result.credential_id,
                privateKeyJwk: privateJwk
            }));
            setStatus("This browser is enrolled as a passkey.");
        } catch (error) {
            setStatus("Passkey enrollment failed.");
        }
    }

    async function login(event) {
        event.preventDefault();
        const usernameInput = document.getElementById("passkeyUsername");
        const username = (usernameInput ? usernameInput.value : "").trim();
        if (!username) {
            setStatus("Enter your username first.");
            return;
        }
        const savedRaw = localStorage.getItem(storageKey(username));
        if (!savedRaw) {
            setStatus("No passkey is enrolled in this browser for that user.");
            return;
        }
        try {
            const saved = JSON.parse(savedRaw);
            const csrf = loginForm.dataset.csrf || "";
            const challengeResponse = await fetch("/auth/passkey/challenge", {
                method: "POST",
                headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
                body: JSON.stringify({ username: username })
            });
            const challengeData = await challengeResponse.json().catch(function () { return {}; });
            if (!challengeResponse.ok || !challengeData.challenge) {
                setStatus(challengeData.error || "Could not start passkey sign-in.");
                return;
            }
            const privateKey = await crypto.subtle.importKey(
                "jwk", saved.privateKeyJwk, { name: "Ed25519" }, false, ["sign"]
            );
            const signature = await crypto.subtle.sign(
                "Ed25519", privateKey, new TextEncoder().encode(challengeData.challenge)
            );
            const verifyResponse = await fetch("/auth/passkey/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
                body: JSON.stringify({
                    credential_id: saved.credentialId,
                    signature: bytesToBase64Url(signature),
                    origin: window.location.origin
                })
            });
            const verifyData = await verifyResponse.json().catch(function () { return {}; });
            if (!verifyResponse.ok) {
                setStatus(verifyData.error || "Passkey verification failed.");
                return;
            }
            window.location.href = "/";
        } catch (error) {
            setStatus("Passkey sign-in failed.");
        }
    }

    if (enrollBtn) {
        enrollBtn.addEventListener("click", enroll);
    }
    if (loginForm) {
        loginForm.addEventListener("submit", login);
    }
})();
