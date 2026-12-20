# SecureShop Vulnerability Patch Report

**Date:** December 20, 2026  
**Scope:** All residual findings reported after testing the 39 categories in `ProtectedVuln.md`.  
**Result:** All reported findings are patched. The full isolated verification harness now passes **42 / 42 checks (0 failed)**.

---

## 1. Summary of Patches

| Severity | Vulnerability / Finding | Patch Applied | Files Changed |
| :--- | :--- | :--- | :--- |
| **High** | Unauthenticated `/auth/outbox` leaked OTPs and verification links for all users (1.5, 2.1, 4.5) | The outbox is disabled by default with `ENABLE_DEMO_OUTBOX=false`. When enabled, it requires an authenticated admin account and returns `404` otherwise. The navigation link is shown only to an admin when the flag is enabled. | `config.py`, `secureshop/blueprints/auth.py`, `secureshop/templates/base.html` |
| **High** | `/auth/verify-2fa` displayed `user.totp_secret` and the live 6-digit TOTP code (1.5, 2.1, 4.5) | Removed the TOTP secret and live code from the 2FA page. The route no longer computes or passes the live TOTP code. | `secureshop/blueprints/auth.py`, `secureshop/templates/auth/verify_2fa.html` |
| **High** | Step-1 `/auth/login` cleared `otp_locked_until` and `failed_otp_attempts`, bypassing OTP lockout (1.5, 2.1, 4.8) | Active OTP lockouts now reject Step-1 re-login with HTTP `429`. The lock is cleared only after expiry or after successful Step 2. Failed OTP attempts are not reset during Step 1. | `secureshop/blueprints/auth.py` |
| **Medium** | Passwords of 73–128 characters caused a bcrypt `ValueError` and HTTP `500` (3.6, 4.7) | Added strict password validation against the bcrypt 72-byte limit at registration and password change. Invalid input returns HTTP `400`. `User.set_password()` also checks the limit as defense in depth. | `secureshop/utils.py`, `secureshop/models.py`, `secureshop/blueprints/auth.py`, `secureshop/blueprints/account.py`, `secureshop/templates/auth/register.html` |
| **Medium** | Huge `page` values and huge product IDs caused SQLite integer overflow and HTTP `500` (4.11) | `page` is parsed safely and clamped to `1..10000`. Oversized integer route parameters are rejected with `404` before database access. Price filters are bounded to a safe decimal range. | `secureshop/blueprints/shop.py`, `secureshop/__init__.py` |
| **Medium/Low** | Missing keystroke telemetry returned `trusted=True` and wrote no audit log (2.2) | Missing or empty telemetry now returns `trusted=False` with `anomaly="missing_keystroke_telemetry"`, writes `BEHAVIORAL_ANOMALY`, and cannot update the behavioral baseline. | `secureshop/utils.py` |
| **Medium/Low** | Per-user `allowed_region` was not enforced and public IPs used a first-octet GeoIP heuristic (2.8) | `check_context_access_policy()` now enforces `user.allowed_region` (default `LOCAL`). Public IPs are denied by default instead of being mapped by first octet. | `secureshop/utils.py` |
| **Low** | Business hours were disabled by default and passkey verification skipped context policy (2.9) | `ENFORCE_BUSINESS_HOURS` now defaults to `true` with UTC hours `06:00–22:00`. Passkey verification now calls `check_context_access_policy()` and returns `403` on region or off-hours violations. | `config.py`, `secureshop/blueprints/auth.py` |
| **Low** | Passkey verification had no origin/RP check (2.7, 2.12) | Passkey verification requires an allowed origin. By default only the current request origin is accepted; `PASSKEY_ALLOWED_ORIGINS` can configure an explicit allow-list. Missing or mismatched origin returns `403`. | `secureshop/utils.py`, `secureshop/blueprints/auth.py`, `config.py` |
| **Low** | Passkey flow had no browser UI (2.7, 2.12) | Added a browser passkey login form and profile enrollment button with Web Crypto Ed25519 support. Added `/auth/passkey/enroll` for authenticated users. Private keys stay in the browser. | `secureshop/blueprints/auth.py`, `secureshop/templates/auth/login.html`, `secureshop/templates/account/profile.html`, `secureshop/templates/base.html`, `secureshop/static/js/passkey.js` |
| **Low** | `SESSION_COOKIE_SECURE` defaulted to `false` (4.1) | Default is now `true`. Local HTTP development must explicitly set `SESSION_COOKIE_SECURE=false`. | `config.py` |
| **Low** | `run.py` enabled debug mode by default (4.11) | `FLASK_ENV` now defaults to `production`. Debug mode requires `FLASK_ENV=development`. | `run.py` |
| **Defense in depth** | Session records stored a User-Agent hash but never checked it (2.1) | `load_logged_in_user()` now compares the stored User-Agent hash. A mismatch revokes the session and logs `SESSION_HIJACK_SUSPECTED`. | `secureshop/utils.py` |

---

## 2. Configuration Changes

| Setting | Old Default | New Default | Notes |
| :--- | :--- | :--- | :--- |
| `SESSION_COOKIE_SECURE` | `false` | `true` | Set `SESSION_COOKIE_SECURE=false` only for local plain-HTTP development. |
| `ENFORCE_BUSINESS_HOURS` | `false` | `true` | Login is restricted to UTC hours configured below. |
| `ALLOWED_LOGIN_HOUR_START` | `0` | `6` | Earliest allowed login hour in UTC. |
| `ALLOWED_LOGIN_HOUR_END` | `23` | `22` | Latest allowed login hour in UTC. |
| `ENABLE_DEMO_OUTBOX` | Not present | `false` | When `true`, only an authenticated admin can open `/auth/outbox`. |
| `PASSKEY_ALLOWED_ORIGINS` | Not present | Empty list | Empty means same-origin only. Comma-separated origins can be configured. |
| `FLASK_ENV` in `run.py` | `development` | `production` | Debug mode is opt-in. |

---

## 3. Verification

### Environment
- Python 3.13.17
- Flask test client
- Isolated temporary SQLite database (project database was not touched)
- Temporary test harness was removed after the run

### Test Results
- **Total checks:** 42
- **Passed:** 42
- **Failed:** 0

The checks covered all 39 categories in `ProtectedVuln.md`, with separate checks for the three original 2FA findings, passkey cryptography, and passkey origin/context controls.

Key verified results:
- `GET /auth/outbox` returns `404` without an authenticated admin, and the response contains no OTP or verification text.
- The 2FA page does not contain the TOTP secret or the live TOTP code.
- Five wrong OTPs return `[401, 401, 401, 401, 429]`. Step-1 re-login then returns `429`, and `otp_locked_until` remains set.
- A 73-byte password returns HTTP `400` at registration and password change.
- `GET /?page=999999999999999999999` returns HTTP `200`. Huge product and cart product IDs return HTTP `404`.
- Missing telemetry is logged as `missing_keystroke_telemetry` and is not trusted.
- `8.8.8.8` resolves to `FOREIGN-UNTRUSTED`. Per-user `allowed_region` blocks mismatched regions.
- Off-hours login is blocked for both password and passkey flows.
- Passkey verification rejects bad, missing, and spoofed origins with `403`, rejects tampered signatures and credential mismatch with `401`, and rejects challenge reuse.
- Passkey enrollment works, and the login/profile pages contain the new UI controls.
- Default config checks confirm `SESSION_COOKIE_SECURE=true`, `ENFORCE_BUSINESS_HOURS=true`, and production mode in `run.py`.
- All original 39-category regression checks still pass.

### Not Run / Limitations
- The browser passkey JavaScript passed `node --check`, but it was not executed in a real browser.
- No HTTPS/TLS server was started. The Secure cookie default is verified in configuration only; production deployment still needs HTTPS.
- Public IP geolocation now denies all public IPs by default. There is no external GeoIP service. To allow specific public regions, the application would need a trusted GeoIP source or a reverse-proxy header policy.

---

## 4. Notes for Local Development

With the new secure defaults:
- Use HTTPS, or set `SESSION_COOKIE_SECURE=false` for plain HTTP local development.
- Login is allowed only between 06:00 and 22:00 UTC by default. Override `ALLOWED_LOGIN_HOUR_START`, `ALLOWED_LOGIN_HOUR_END`, or `ENFORCE_BUSINESS_HOURS` for local testing.
- The demo mail outbox is off by default. To inspect it locally, set `ENABLE_DEMO_OUTBOX=true` and sign in as an admin. In tests, OTPs can still be read directly from the `EmailOutbox` table.
