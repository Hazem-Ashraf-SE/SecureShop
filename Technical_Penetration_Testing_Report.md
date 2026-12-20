# Technical Security Assessment & Penetration Testing Results Report — SecureShop (Phase 2 / v2.0)

---

## 1. Cover Page

| Field | Details |
| :--- | :--- |
| **Report Title** | Technical Security Assessment & Penetration Testing Results Report — Phases 1 & 2 (Items 1–26 of 39) |
| **Target Application** | **SecureShop** — Modular Flask E-Commerce Web Application |
| **Organization / Course** | Department of Computer Engineering Technology, Elsewedy University of Technology – Polytechnic of Egypt (`CET431 – Software Security`, Fall 2026) |
| **Assessment Date** | December 20, 2026 |
| **Report Author** | SecureShop Security Assessment & Red/Blue Verification Team |
| **Document Version** | **v2.0 — Phase 2 Complete (26 / 39 Vulnerability Categories Assessed)** |
| **Classification** | **CONFIDENTIAL — Academic Laboratory Use Only** |

---

## 2. Document Control & Version History

| Version | Date | Author | Reviewer | Status | Summary of Changes |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1.0** | 2026-12-20 | Red/Blue Security Assessment Team | Course Instructor / Blue Team Lead | Completed (Phase 1) | Initial report structure (Sections 1–21); completed white-box code review and defensive control verification for **Phase 1: First 13 vulnerabilities** (`PT-01` through `PT-13`, corresponding to `1.1–1.5` and `2.1–2.8` in `Vulnerabilities.md`). |
| **2.0** | 2026-12-20 | Red/Blue Security Assessment Team | Course Instructor / Blue Team Lead | **Completed (Phase 2)** | Added white-box audit & dynamic control verification for **Phase 2: Second 13 vulnerabilities** (`PT-14` through `PT-26`, corresponding to `2.9–2.12` and `3.1–3.9` in `Vulnerabilities.md`); updated Executive Summary, Summary Matrix, Risk Chains, Remediation Roadmap, and Appendices. |
| **3.0** | *Scheduled* | Red/Blue Security Assessment Team | Pending | Planned (Phase 3) | Upcoming assessment of vulnerabilities 27–39 (`3.10–3.11` and `4.1–4.11` in `Vulnerabilities.md`) and consolidated final posture sign-off. |

---

## 3. Table of Contents

1. [Cover Page](#1-cover-page)
2. [Document Control & Version History](#2-document-control--version-history)
3. [Table of Contents](#3-table-of-contents)
4. [Executive Summary](#4-executive-summary)
5. [Assessment Overview](#5-assessment-overview)
6. [Scope of Assessment](#6-scope-of-assessment)
7. [Rules of Engagement (RoE)](#7-rules-of-engagement-roe)
8. [Testing Methodology](#8-testing-methodology)
9. [Tools and Technologies](#9-tools-and-technologies)
10. [Target Environment Description](#10-target-environment-description)
11. [Attack Surface Analysis](#11-attack-surface-analysis)
12. [Vulnerability Summary (Phases 1 & 2: 26 / 39)](#12-vulnerability-summary-phases-1--2-26--39)
13. [Risk Assessment & Severity Classification](#13-risk-assessment--severity-classification)
14. [Detailed Vulnerability Findings (PT-01 to PT-26)](#14-detailed-vulnerability-findings-pt-01-to-pt-26)
    - [PT-01 (1.1): Excessive Trust in Client-Side Controls (Price Tampering)](#pt-01-11-excessive-trust-in-client-side-controls-price-tampering)
    - [PT-02 (1.2): Flawed Enforcement of Business Rules (Coupon Stacking / Alternating Codes)](#pt-02-12-flawed-enforcement-of-business-rules-coupon-stacking--alternating-codes)
    - [PT-03 (1.3): Inconsistent Handling of Exceptional Input (Email Truncation & Admin Privilege Escalation)](#pt-03-13-inconsistent-handling-of-exceptional-input-email-truncation--admin-privilege-escalation)
    - [PT-04 (1.4): Insufficient Workflow Validation (Checkout/Payment Bypass via Request Replay)](#pt-04-14-insufficient-workflow-validation-checkoutpayment-bypass-via-request-replay)
    - [PT-05 (1.5): 2FA Broken Logic (Client-Side `verify` Cookie Hijacking & OTP Brute-Force / Residual Exposure)](#pt-05-15-2fa-broken-logic-client-side-verify-cookie-hijacking--otp-brute-force--residual-exposure)
    - [PT-06 (2.1): Account Takeover (ATO)](#pt-06-21-account-takeover-ato)
    - [PT-07 (2.2): Automated Bot / Credential Pasting](#pt-07-22-automated-bot--credential-pasting)
    - [PT-08 (2.3): Imposter / Unfamiliar Manual Typing](#pt-08-23-imposter--unfamiliar-manual-typing)
    - [PT-09 (2.4): Behavioral Profile Poisoning (Learning from Untrusted Logins)](#pt-09-24-behavioral-profile-poisoning-learning-from-untrusted-logins)
    - [PT-10 (2.5): Sensitive Keystroke Data Exposure](#pt-10-25-sensitive-keystroke-data-exposure)
    - [PT-11 (2.6): Plaintext / Weak Password Storage (Lab 4)](#pt-11-26-plaintext--weak-password-storage-lab-4)
    - [PT-12 (2.7): Password Phishing](#pt-12-27-password-phishing)
    - [PT-13 (2.8): Remote / Out-of-Region Logins](#pt-13-28-remote--out-of-region-logins)
    - [PT-14 (2.9): Off-Hours Access](#pt-14-29-off-hours-access)
    - [PT-15 (2.10): Coordinate / GPS Spoofing](#pt-15-210-coordinate--gps-spoofing)
    - [PT-16 (2.11): OTP Code Capture / Replay](#pt-16-211-otp-code-capture--replay)
    - [PT-17 (2.12): Cryptographic Signature Tampering (Flipped Byte) & Credential ID Mismatch](#pt-17-212-cryptographic-signature-tampering-flipped-byte--credential-id-mismatch)
    - [PT-18 (3.1): Excessive Trust in Client-Side Controls (Full Catalog)](#pt-18-31-excessive-trust-in-client-side-controls-full-catalog)
    - [PT-19 (3.2): High-Level Logic Vulnerability](#pt-19-32-high-level-logic-vulnerability)
    - [PT-20 (3.3): Inconsistent Security Controls](#pt-20-33-inconsistent-security-controls)
    - [PT-21 (3.4): Flawed Enforcement of Business Rules (Full Catalog)](#pt-21-34-flawed-enforcement-of-business-rules-full-catalog)
    - [PT-22 (3.5): Low-Level Logic Flaw](#pt-22-35-low-level-logic-flaw)
    - [PT-23 (3.6): Inconsistent Handling of Exceptional Input (Full Catalog)](#pt-23-36-inconsistent-handling-of-exceptional-input-full-catalog)
    - [PT-24 (3.7): Weak Isolation on a Dual-Use Endpoint](#pt-24-37-weak-isolation-on-a-dual-use-endpoint)
    - [PT-25 (3.8): Insufficient Workflow Validation (Full Catalog)](#pt-25-38-insufficient-workflow-validation-full-catalog)
    - [PT-26 (3.9): Authentication Bypass via Flawed State Machine](#pt-26-39-authentication-bypass-via-flawed-state-machine)
15. [Attack Scenarios & Conceptual Risk Chains](#15-attack-scenarios--conceptual-risk-chains)
16. [Security Controls Assessment](#16-security-controls-assessment)
17. [Overall Testing Results (Phases 1 & 2)](#17-overall-testing-results-phases-1--2)
18. [Remediation Roadmap](#18-remediation-roadmap)
19. [Retesting & Verification Results](#19-retesting--verification-results)
20. [Final Security Assessment & Conclusion (Phases 1 & 2)](#20-final-security-assessment--conclusion-phases-1--2)
21. [Appendices](#21-appendices)

---

## 4. Executive Summary

This report documents **Phases 1 & 2 (v2.0)** of the technical security assessment and control verification conducted against the hardened **SecureShop** e-commerce platform (`d:\SoftwareSecurity`), evaluating the first **26 of 39** threat categories (`66.7%` coverage) defined in [Vulnerabilities.md](Vulnerabilities.md) against the mitigations recorded in [ProtectedVuln.md](ProtectedVuln.md).

### Key Assessment Outcomes (Cumulative Phases 1 & 2)
- **Total Categories Evaluated:** `26 / 39` (Phase 1: `1.1–1.5`, `2.1–2.8` | Phase 2: `2.9–2.12`, `3.1–3.9`)
- **Fully Mitigated / Effective Controls:** **20 / 26** (`76.9%`) — `PT-01..PT-04`, `PT-09..PT-12`, `PT-15..PT-26`
- **Partially Mitigated / Residual Weaknesses Identified:** **6 / 26** (`23.1%`) — `PT-05`, `PT-06`, `PT-07`, `PT-08`, `PT-13`, `PT-14`
- **Residual Risk Breakdown Across All 26 Evaluated Items:**
  - **Critical:** `0`
  - **High:** `2` (`PT-05` MFA demo secret/outbox exposure & Step-1 lockout reset; `PT-06` cascading ATO risk if password is leaked)
  - **Medium:** `2` (`PT-07` detect-only posture & telemetry omission gap; `PT-13` per-user `allowed_region` not enforced & simulated first-octet GeoIP)
  - **Low:** `8` (`PT-02` SQLite row-locking note; `PT-08` imposter detect-only note; `PT-12` Passkey UI wiring; `PT-14` `ENFORCE_BUSINESS_HOURS` disabled by default & absent on passkey verify; `PT-17` passkey challenge username enumeration & FIDO2 `signCount`; `PT-19` admin negative `total_usage_limit`; `PT-20` admin audit logging / `image_url` scheme check; `PT-23` admin controller max-length checks)
  - **Informational / Fully Mitigated (`0.0`):** `14`

### Overall Security Posture (Through Phase 2)
Phase 2 thoroughly evaluated **cryptographic authentication integrity (`2.9–2.12`)** and **application-wide business logic (`3.1–3.9`)**. Results were exceptionally strong: **12 of the 13 Phase 2 categories passed core security verification**, confirming robust defenses against GPS/coordinate spoofing, Email OTP & TOTP replay, Ed25519 signature bit-flipping and credential ID mismatch, mass-assignment, negative quantities, 32-bit/64-bit integer overflows, inconsistent RBAC across all 9 admin endpoints, expired/inactive/cross-order coupon reuse, CRLF/null-byte injection, dual-use endpoint ATO, cross-user cart/order IDOR, unverified login workflows, and `PENDING_2FA`/post-suspension authentication state-machine bypasses.

No new Critical or High vulnerabilities were discovered in Phase 2. Minor Low-severity quality/defense-in-depth findings were identified in `admin.py` (negative `total_usage_limit`, missing audit logs and controller-level string length checks), `auth.py` (username enumeration response differential on `/auth/passkey/challenge`, passkey endpoint omitting contextual policy check), and `config.py` (`ENFORCE_BUSINESS_HOURS=False` default). Remediating the two High-severity Phase 1 items (`PT-05`/`PT-06`) remains the top priority before deployment.

---

## 5. Assessment Overview

- **Purpose:** Independently verify that every security control documented in [ProtectedVuln.md](ProtectedVuln.md) functions as intended in the live SecureShop codebase, identify any bypass conditions or residual weaknesses, and generate traceable audit evidence aligned with `CET431` project grading requirements.
- **Engagement Type:** White-Box / Gray-Box Security Assessment (full source code review combined with isolated dynamic verification using Flask's `test_client()` against an in-memory SQLite instance).
- **Phased Reporting Strategy:**
  - **Phase 1 (v1.0 — Completed):** Vulnerabilities `1–13` (`1.1–1.5`, `2.1–2.8`).
  - **Phase 2 (v2.0 — This Document):** Vulnerabilities `14–26` (`2.9–2.12`, `3.1–3.9`).
  - **Phase 3 (v3.0 — Upcoming):** Vulnerabilities `27–39` (`3.10–3.11`, `4.1–4.11`).

---

## 6. Scope of Assessment

### In-Scope Assets (Phase 1)
| Asset / Component | Path / Route | Scope Relevance |
| :--- | :--- | :--- |
| Application Factory & Security Middleware | `secureshop/__init__.py`, `config.py` | Global CSRF validation, rate limiting, security headers, error handlers |
| Authentication, MFA & Outbox Blueprint | `secureshop/blueprints/auth.py` (`/auth/*`) | Registration, email verification, login, 2FA, passkey endpoints, outbox |
| Shopping Cart & Checkout Blueprints | `secureshop/blueprints/cart.py`, `checkout.py` | Pricing integrity, quantity bounds, coupon engine, order state machine |
| Account & Admin Blueprints | `secureshop/blueprints/account.py`, `admin.py` | Profile edits, isolated password change, RBAC administration |
| Storefront & Newsletter Blueprint | `secureshop/blueprints/shop.py` (`/`, `/newsletter/subscribe`) | Catalogue rendering, safe redirects, newsletter coupon issuance |
| Security Utilities & Data Models | `secureshop/utils.py`, `secureshop/models.py`, `seed.py` | Validators, bcrypt hashing, behavioral Z-score engine, GeoIP, TOTP |
| Client-Side Templates & Telemetry Script | `secureshop/templates/**`, `static/js/security_telemetry.js` | CSRF token injection, keystroke interval collection, 2FA UI rendering |

### Explicitly Excluded Assets
- External third-party CDNs (`cdn.jsdelivr.net`, `images.unsplash.com`).
- Host operating system services, external networks, university infrastructure, and non-project directories.
- Container/Docker infrastructure (not yet provisioned in this project phase).

---

## 7. Rules of Engagement (RoE)

1. **Authorization:** Assessment is conducted strictly on the team-owned local SecureShop codebase inside `d:\SoftwareSecurity` per `CET431` course guidelines.
2. **Isolation & Non-Destructive Testing:** All dynamic control verifications run against an isolated in-memory Flask test instance (`sqlite:///:memory:`), preserving workspace files and production seed data intact.
3. **Permitted Techniques:** Static source-code auditing, configuration inspection, architectural threat modeling, and automated functional/negative HTTP assertions via Flask's `app.test_client()`.
4. **Restrictions:** No testing against external hosts or third-party systems; no denial-of-service stress flooding against host OS networking; no weaponized malware, credential harvesters, or reusable offensive scripts are generated.
5. **Evidence Standards:** All observed HTTP status codes, database state deltas, header checks, and `SecurityAuditLog` entries are recorded directly from live test execution outputs.

---

## 8. Testing Methodology

This assessment combines **OWASP Web Security Testing Guide (WSTG v4.2)**, **OWASP ASVS Level 2**, and **NIST SP 800-115** structured across five phases:

1. **Reconnaissance & Architecture Review:** Mapped all registered Flask blueprints, routes, ORM schemas (`models.py`), middleware hooks (`__init__.py`), and security policy defaults (`config.py`).
2. **Threat Modeling & Hypothesis Formulation:** Cross-referenced each of the 13 Phase 1 items in [Vulnerabilities.md](Vulnerabilities.md) with its claimed mitigation in [ProtectedVuln.md](ProtectedVuln.md) to formulate edge-case test hypotheses (e.g., boundary values, state transitions, omitted client telemetry, lockout reset paths).
3. **White-Box Static Code Analysis:** Traced request lifecycles line-by-line across controllers, helpers, Jinja templates, and client JavaScript to catch subtle logic gaps invisible to surface-level checks.
4. **Dynamic Control Verification:** Executed deterministic automated negative test cases via Flask's `test_client()` validating HTTP response codes, database invariants, session attributes, response headers, and `SecurityAuditLog` entries.
5. **Risk Rating & Remediation Design:** Scored residual findings with CVSS v3.1 and drafted actionable, drop-in code remediations.

---

## 9. Tools and Technologies

| Category | Tool / Library | Version / Role in Assessment |
| :--- | :--- | :--- |
| Runtime & Language | Python | `3.12.1` — Static review & automated security verification harness |
| Web Test Client | Flask / Werkzeug `test_client()` | `Flask 3.0.2` / `Werkzeug 3.0.1` — In-process HTTP request/response & cookie/session inspection |
| ORM & Database Inspection | Flask-SQLAlchemy / SQLAlchemy | `3.1.1` / `2.0.40` — Direct verification of `User`, `CartItem`, `Order`, `CouponUsage`, `SecurityAuditLog` state |
| Cryptographic Inspection | `bcrypt`, `cryptography`, `hmac` | `bcrypt 4.3.0`, `cryptography 42.0.7` — Verification of password hash format, salt uniqueness, OTP hashing, and TOTP steps |
| Standards & Frameworks | OWASP WSTG v4.2, CWE, CVSS v3.1 | Classification, severity quantification, and compliance mapping |

---

## 10. Target Environment Description

- **Application Stack:** Python 3.12, Flask 3.0.2 (Application Factory pattern with 6 modular Blueprints), Jinja2 3.1.2 (auto-escaping enabled), Bootstrap 5.3.3 + custom Warm Beige / Liquid Glass stylesheet (`styles.css`).
- **Database Layer:** SQLAlchemy 2.0.40 ORM defaulting to SQLite (`instance/secureshop.db`), configurable to PostgreSQL via `DATABASE_URL`.
- **Authentication & Session Architecture:**
  - Passwords hashed via `bcrypt` (cost factor 12).
  - Server-tracked opaque session tokens (`UserSession`, 48-byte `secrets.token_urlsafe`) stored inside Flask's HMAC-signed cookie (`HttpOnly=True`, `SameSite=Lax`, `Secure` env-configurable).
  - Explicit session `auth_state` (`PENDING_2FA` → `AUTHENTICATED`).
  - Dual 2FA support (6-digit HMAC-SHA256 hashed Email OTP with 5-min expiry + RFC 6238 30s TOTP with monotonic replay protection) plus backend Ed25519 Passkey routes.
- **Global Middleware (`secureshop/__init__.py`):**
  - `before_request`: Global IP sliding-window rate limiter (`120 req/min`), strict server-side session loader, global anti-CSRF validator on `POST`/`PUT`/`PATCH`/`DELETE`.
  - `after_request`: `CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cache-Control: no-store` on sensitive routes, and removal of `Server`/`X-Powered-By` banners.

---

## 11. Attack Surface Analysis

| Entry Point Category | Endpoints | Auth Required | Primary Inputs / Vectors | Key Security Controls Present |
| :--- | :--- | :---: | :--- | :--- |
| **Registration & Verification** | `POST /auth/register`, `GET /auth/verify/<token>`, `POST /auth/resend-verification` | Public | `username`, `email`, `display_name`, `password`, URL `token` | CSRF, IP rate limit (`10/5m`), RFC email validator (`<=254` chars), hardcoded `role='customer'`, single-use expiring token |
| **Authentication & MFA** | `POST /auth/login`, `POST /auth/verify-2fa`, `POST /auth/logout` | Public / Pending 2FA | `identifier`, `password`, `next`, `keystroke_intervals`, `is_pasted`, `otp_code`, socket IP | CSRF, account + IP lockouts, bcrypt, server-side `PENDING_2FA` state, hashed 6-digit OTP, no-replay TOTP, socket-IP region check |
| **Passkey API** | `POST /auth/passkey/challenge`, `POST /auth/passkey/verify` | Public | JSON `username`, `credential_id`, `signature` | CSRF header, rate limit (`15/m`), single-use session challenge, user-bound `WebAuthnCredential`, Ed25519 verification |
| **Offline Mail Viewer** | `GET /auth/outbox` | **None (Residual Gap)** | None (reads latest 30 `EmailOutbox` rows) | **Unauthenticated** — exposes verification links and 2FA OTPs across users in lab build |
| **Storefront & Newsletter** | `GET /`, `GET /product/<id>`, `POST /newsletter/subscribe`, `GET /datasheet/<file>` | Public | `q`, `category`, `min_price`, `max_price`, `email`, `next`, `filename` | Parameterized ORM, Jinja auto-escape, strict email validator, relative-only redirects, canonicalized path check |
| **Shopping Cart** | `GET /cart/`, `POST /cart/add/<id>`, `POST /cart/update/<id>`, `POST /cart/remove/<id>` | Authenticated | `quantity` (any client `price`/`total` ignored) | CSRF, ownership filter (`user_id=g.user.id`), integer bounds `1..99`, stock check, authoritative `Product.price` |
| **Checkout & Orders** | `GET /checkout/`, `POST /checkout/apply-coupon`, `POST /checkout/process`, `GET /checkout/confirmation/<id>` | Authenticated | `coupon_code`, `order_id` | CSRF, deduplicated coupon set, `MAX_COUPONS_PER_ORDER=2`, `50%` cap, ACID credit deduction, strict `PAID`/`CONFIRMED` ownership check |
| **Account & Admin** | `POST /account/update-profile`, `POST /account/change-password`, `/admin/*` | Authenticated / Admin | `display_name`, `email`, passwords, admin CRUD forms | CSRF, field allow-list, isolated self-service password change + session rotation, explicit `role=='admin'` RBAC (`403`) |

---

## 12. Vulnerability Summary (Phases 1 & 2: 26 / 39)

| ID | Ref | Phase | Vulnerability / Threat Category | Assessment Result | Residual Severity | Residual CVSS v3.1 |
| :---: | :---: | :---: | :--- | :---: | :---: | :---: |
| **PT-01** | 1.1 | P1 | Excessive Trust in Client-Side Controls (Price Tampering) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-02** | 1.2 | P1 | Flawed Enforcement of Business Rules (Coupon Stacking / Alternating Codes) | **Mitigated (Pass)** | Low *(SQLite note)* | `3.1` |
| **PT-03** | 1.3 | P1 | Inconsistent Handling of Exceptional Input (Email Truncation & Admin Privilege Escalation) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-04** | 1.4 | P1 | Insufficient Workflow Validation (Checkout/Payment Bypass via Request Replay) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-05** | 1.5 | P1 | 2FA Broken Logic (`verify` Cookie Hijacking, OTP Brute-Force & **Residual Demo Exposure / Lockout Reset**) | **Partially Mitigated** | **High** | **`8.1`** |
| **PT-06** | 2.1 | P1 | Account Takeover (ATO) *(Core defenses pass; impacted by PT-05 MFA exposure)* | **Partially Mitigated** | **High** | **`7.5`** |
| **PT-07** | 2.2 | P1 | Automated Bot / Credential Pasting *(Detect-only mode & telemetry omission bypass)* | **Partially Mitigated** | **Medium** | **`5.3`** |
| **PT-08** | 2.3 | P1 | Imposter / Unfamiliar Manual Typing *(Detect-only mode & cold-start window)* | **Partially Mitigated** | **Low** | **`3.7`** |
| **PT-09** | 2.4 | P1 | Behavioral Profile Poisoning (Learning from Untrusted Logins) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-10** | 2.5 | P1 | Sensitive Keystroke Data Exposure | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-11** | 2.6 | P1 | Plaintext / Weak Password Storage (Lab 4) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-12** | 2.7 | P1 | Password Phishing | **Mitigated (Pass)** | Low *(Passkey UI)* | `3.1` |
| **PT-13** | 2.8 | P1 | Remote / Out-of-Region Logins *(Per-user `allowed_region` ignored & heuristic GeoIP)* | **Partially Mitigated** | **Medium** | **`5.3`** |
| **PT-14** | 2.9 | P2 | Off-Hours Access *(Server UTC enforcement verified; disabled by default & omitted on passkey)* | **Partially Mitigated** | **Low** | **`3.1`** |
| **PT-15** | 2.10 | P2 | Coordinate / GPS Spoofing | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-16** | 2.11 | P2 | OTP Code Capture / Replay | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-17** | 2.12 | P2 | Cryptographic Signature Tampering (Flipped Byte) & Credential ID Mismatch | **Mitigated (Pass)** | Low *(Enum / `signCount`)* | `3.1` |
| **PT-18** | 3.1 | P2 | Excessive Trust in Client-Side Controls (Full Catalog) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-19** | 3.2 | P2 | High-Level Logic Vulnerability | **Mitigated (Pass)** | Low *(Admin neg limit)* | `2.7` |
| **PT-20** | 3.3 | P2 | Inconsistent Security Controls | **Mitigated (Pass)** | Low *(Admin audit log)* | `2.4` |
| **PT-21** | 3.4 | P2 | Flawed Enforcement of Business Rules (Full Catalog) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-22** | 3.5 | P2 | Low-Level Logic Flaw | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-23** | 3.6 | P2 | Inconsistent Handling of Exceptional Input (Full Catalog) | **Mitigated (Pass)** | Low *(Admin lengths)* | `2.4` |
| **PT-24** | 3.7 | P2 | Weak Isolation on a Dual-Use Endpoint | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-25** | 3.8 | P2 | Insufficient Workflow Validation (Full Catalog) | **Mitigated (Pass)** | Informational | `0.0` |
| **PT-26** | 3.9 | P2 | Authentication Bypass via Flawed State Machine | **Mitigated (Pass)** | Informational | `0.0` |

**Cumulative Totals (26 / 39 Assessed):** `0 Critical` | `2 High` | `2 Medium` | `8 Low` | `14 Informational / Fully Mitigated`

---

## 13. Risk Assessment & Severity Classification

Findings are evaluated using **CVSS v3.1 Base Metrics** combined with SecureShop business-impact weighting:

| Severity | CVSS v3.1 Range | Criteria & Remediation SLA |
| :--- | :---: | :--- |
| **Critical** | `9.0 – 10.0` | Direct unauthenticated RCE, full database compromise, or unauthenticated admin takeover. Immediate patch required. |
| **High** | `7.0 – 8.9` | MFA bypass with leaked credentials, privilege escalation, or direct financial loss. Remediate prior to deployment. |
| **Medium** | `4.0 – 6.9` | Conditional bypass of secondary defenses (bot/behavioral enforcement, per-user GeoIP policy) or partial control weakness. Remediate in current release cycle. |
| **Low** | `0.1 – 3.9` | Minor defense-in-depth gaps, edge-case race windows, or hardening enhancements with high prerequisites. Address in upcoming sprint. |
| **Informational / Mitigated** | `0.0` | Security control verified effective; architectural observations recorded for continuous improvement. |

---

## 14. Detailed Vulnerability Findings (PT-01 to PT-26)

---

### PT-01 (1.1): Excessive Trust in Client-Side Controls (Price Tampering)

- **Finding ID:** `PT-01` (Maps to `Vulnerabilities.md` §1.1 & `Requirements.md` `SR-1`)
- **Vulnerability Title:** Excessive Trust in Client-Side Controls (Price Tampering)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual — Would be **Critical / 9.1** if unmitigated)
- **CVSS Score & Vector:** `0.0` Residual (Baseline Unmitigated Threat: `CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:N` — `6.5` / Business High)
- **CWE / OWASP Mapping:** `CWE-602` (Client-Side Enforcement of Server-Side Security), `CWE-840` (Business Logic Errors) | `OWASP A04:2021` (Insecure Design)
- **Affected Assets:**
  - `POST /cart/add/<product_id>` (`secureshop/blueprints/cart.py:17-75`)
  - `POST /cart/update/<item_id>` (`secureshop/blueprints/cart.py:78-122`)
  - `POST /checkout/process` (`secureshop/blueprints/checkout.py:108-235`)
  - `calculate_cart_summary()` (`secureshop/utils.py:492-564`)
- **Vulnerability Description:** In vulnerable e-commerce designs, the server accepts client-submitted `price`, `unit_price`, `total`, or `discount` form parameters, allowing shoppers to purchase expensive inventory for arbitrary amounts (e.g., `$0.01`).
- **Prerequisites:** Authenticated customer session (`alice`) and valid CSRF token.
- **Technical Discovery Process:** Inspected `catalogue.html` and `product_detail.html` to verify no hidden price inputs exist; reviewed `cart.py`, `checkout.py`, `models.py` (`CartItem`), and `utils.py` to trace how line-item and order totals are calculated.
- **Validation Approach & Test Conditions:**
  1. Authenticated as `alice` (`$750.00` initial store credit) and selected `NetGuard Pro Zero-Trust Firewall Appliance` (`$299.00`).
  2. Submitted `POST /cart/add/3` with extra non-authoritative form fields (`price=0.01`, `unit_price=0.01`, `total=0.01`) alongside `quantity=1` and a valid `csrf_token`.
  3. Inspected `CartItem.line_total` in the database, then submitted `POST /checkout/process` injecting `final_total=0.01`, `price=0.01`, and `discount=298.99`.
  4. Verified post-checkout `User.store_credit` deduction and `SecurityAuditLog` entries.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM state inspector.
- **Verification Summary (Defensive Proof):** The server completely ignored every client-supplied pricing field at both cart and checkout layers, charged the exact authoritative database price (`$299.00`), and emitted two `HIGH` severity audit records.
- **Observed Results & Evidence:**
  - `Product.price` in DB: `$299.00`
  - `POST /cart/add/3` → HTTP `302`; computed `CartItem.line_total`: `$299.00` (client `price=0.01` discarded).
  - `POST /checkout/process` → HTTP `302`; `alice.store_credit`: `$750.00` → `$451.00` (exact deduction: `$299.00`).
  - `SecurityAuditLog` entries generated:
    - `PRICE_TAMPERING_BLOCKED (HIGH): Ignored client-supplied pricing parameters on /cart/add/3`
    - `CHECKOUT_TAMPERING_BLOCKED (HIGH): Ignored client-supplied pricing/total parameters on /checkout/process`
- **Business and Technical Impact:** Zero financial impact in current build (`SR-1` enforced). If broken, direct revenue loss and inventory depletion would occur.
- **Exploitability Analysis:** Not exploitable in the current implementation; `CartItem` has no `unit_price` column and `calculate_cart_summary()` derives totals exclusively from `item.product.price`.
- **Remediation Recommendations (Hardening Enhancement):** Optionally return HTTP `400 Bad Request` when unexpected pricing fields (`price`, `total`, `discount`) are detected instead of silently ignoring them and completing the request (`302`), providing stronger active deterrence.
- **Remediation Implementation Guidance:**
  ```python
  if any(k in request.form for k in ("price", "unit_price", "total", "discount")):
      log_security_event("PRICE_TAMPERING_BLOCKED", ..., severity="HIGH", username=g.user.username)
      abort(400)  # Active rejection in addition to logging
  ```
- **References:** OWASP WSTG-BUSL-01, CWE-602, `ProtectedVuln.md` §1.1.

---

### PT-02 (1.2): Flawed Enforcement of Business Rules (Coupon Stacking / Alternating Codes)

- **Finding ID:** `PT-02` (Maps to `Vulnerabilities.md` §1.2 & `Requirements.md` `SR-2`)
- **Vulnerability Title:** Flawed Enforcement of Business Rules (Coupon Stacking / Alternating Codes)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification; Low Environmental Concurrency Note)**
- **Severity Level:** Low *(Environmental SQLite locking caveat; core coupon logic fully mitigated)*
- **CVSS Score & Vector:** `3.1` (`CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:L/A:N` — Race-condition caveat only under SQLite)
- **CWE / OWASP Mapping:** `CWE-840` (Business Logic Errors), `CWE-362` (Race Condition) | `OWASP A04:2021` (Insecure Design)
- **Affected Assets:**
  - `POST /checkout/apply-coupon` (`secureshop/blueprints/checkout.py:39-94`)
  - `calculate_cart_summary()` (`secureshop/utils.py:492-564`)
  - `config.py:42-44` (`MAX_COUPONS_PER_ORDER=2`, `MAX_CUMULATIVE_DISCOUNT_PERCENT=50`)
- **Vulnerability Description:** Naive coupon validators check only whether a submitted code matches the *last* applied coupon, permitting alternating replay (`A → B → A`) to stack discounts down to `$0.00` or negative totals.
- **Prerequisites:** Authenticated customer session with cart items and at least two active coupon codes (`SAVE25`, `WELCOME10`, `VIP15`).
- **Technical Discovery Process:** Audited `_get_session_coupons()`, `apply_coupon()`, `calculate_cart_summary()`, and `process_checkout()` transaction boundaries.
- **Validation Approach & Test Conditions:**
  1. Added `Faraday Shielded Signal-Blocking Pouch` (`$34.50`) to `alice`'s cart.
  2. Applied `SAVE25` (`$25.00` fixed) and `WELCOME10` (`10%` = `$3.45`).
  3. Attempted alternating replay by re-submitting `SAVE25`, then attempted exceeding the coupon count limit by submitting a third distinct coupon (`VIP15`).
  4. Verified the displayed discount and final payable total against the `50%` cumulative cap (`$17.25` max discount on `$34.50`).
- **Tools Used:** Python 3.12, Flask `test_client()`, regex verification on checkout HTML and `SecurityAuditLog`.
- **Verification Summary (Defensive Proof):** Alternating replay and third-coupon stacking were both rejected with HTTP `400`, and cumulative discounts were strictly capped at `50%` (`$17.25`).
- **Observed Results & Evidence:**
  - `POST /checkout/apply-coupon` (`SAVE25`) → HTTP `302` (accepted #1)
  - `POST /checkout/apply-coupon` (`WELCOME10`) → HTTP `302` (accepted #2)
  - `POST /checkout/apply-coupon` (`SAVE25` replay) → HTTP **`400`**; logged `COUPON_REPLAY_BLOCKED (WARNING): Blocked duplicate/alternating coupon replay 'SAVE25'`
  - `POST /checkout/apply-coupon` (`VIP15` 3rd coupon) → HTTP **`400`** (`MAX_COUPONS_PER_ORDER = 2` enforced)
  - Raw discount (`$25.00 + $3.45 = $28.45`) was hard-capped to **`$17.25`** (50.00% of `$34.50`), leaving Final Total **`$17.25`**.
  - **Code Audit Observations:**
    1. *SQLite Concurrency (`Low`):* `checkout.py:130, 158` uses `.with_for_update()`, which SQLAlchemy silently omits on SQLite (row-level locking only activates on PostgreSQL/MySQL). Under concurrent requests on SQLite, a narrow TOCTOU window could theoretically allow a user to submit two simultaneous checkouts with the same single-use coupon.
    2. *HTTP Response Quirk (`Info`):* Lines `45, 50, 61, 65, 69, 75, 80` return `redirect(...), 400`, which sends a `Location` header with status `400`; browsers render a blank/redirect stub instead of following the redirect. Rendering `checkout.html` directly with status `400` improves UX.
- **Business and Technical Impact:** Alternating stacking and excessive discount abuse are completely eliminated. Switching `DATABASE_URL` to PostgreSQL in Docker resolves the SQLite locking caveat.
- **Exploitability Analysis:** Alternating replay is **not exploitable**. Concurrent coupon redemption race is **Hard** (requires multi-threaded simultaneous checkout under SQLite only).
- **Remediation Recommendations:**
  1. Deploy with **PostgreSQL** (`DATABASE_URL=postgresql://...`) so `SELECT ... FOR UPDATE` enforces true row-level ACID locks.
  2. Add a database-level composite unique constraint on `CouponUsage(coupon_id, user_id)` for single-use coupons (or enforce atomically via SQL `UPDATE coupons SET times_used = times_used + 1 WHERE id = :id AND times_used < total_usage_limit`).
  3. Return `render_template("checkout/checkout.html", summary=...), 400` instead of `redirect(...), 400` on validation errors.
- **Remediation Implementation Guidance:**
  ```python
  # Enforce atomic global limit increment in process_checkout():
  updated = db.session.query(Coupon).filter(
      Coupon.id == coupon.id,
      (Coupon.total_usage_limit.is_(None)) | (Coupon.times_used < Coupon.total_usage_limit)
  ).update({Coupon.times_used: Coupon.times_used + 1}, synchronize_session=False)
  if updated == 0:
      db.session.rollback()
      return render_template("checkout/checkout.html", summary=summary), 400
  ```
- **References:** OWASP WSTG-BUSL-06, CWE-840, CWE-362, `ProtectedVuln.md` §1.2.

---

### PT-03 (1.3): Inconsistent Handling of Exceptional Input (Email Truncation & Admin Privilege Escalation)

- **Finding ID:** `PT-03` (Maps to `Vulnerabilities.md` §1.3 & `Requirements.md` `SR-3`, `SR-4`)
- **Vulnerability Title:** Inconsistent Handling of Exceptional Input (Email Truncation & Admin Privilege Escalation)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual — Would be **Critical / 9.8** if unmitigated)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-222` (Truncation of Security-Relevant Information), `CWE-20` (Improper Input Validation), `CWE-269` (Improper Privilege Management) | `OWASP A01:2021`, `A03:2021`
- **Affected Assets:**
  - `POST /auth/register` (`secureshop/blueprints/auth.py:29-125`)
  - `POST /account/update-profile` (`secureshop/blueprints/account.py:40-96`)
  - `validate_email_strict()` & `admin_required()` (`secureshop/utils.py:65-83, 466-486`)
- **Vulnerability Description:** Occurs when an application dispatches confirmation links to a full overlong email address, silently truncates it at a shorter DB column width so the persisted email ends in a privileged internal domain (e.g., `@secureshop.local`), and derives admin authorization from that email domain.
- **Prerequisites:** Public access to `/auth/register` or authenticated access to `/account/update-profile`.
- **Technical Discovery Process:** Audited `validate_email_strict()`, `User.email` (`String(254)`), `auth.py` registration role assignment, and `admin_required()` authorization logic.
- **Validation Approach & Test Conditions:**
  1. Submitted a 262-character email (`"a"*245 + "@secureshop.local"`) to `POST /auth/register`.
  2. Submitted a 77-character email with an RFC-invalid 65-character local part (`"b"*65 + "@example.com"`) to `POST /auth/register`.
  3. Registered a valid-length account (`corp_claim@secureshop.local`), verified its activation token, completed 2FA login, and requested `GET /admin/`.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Both the truncation mechanism and the domain-based privilege-escalation path are completely eliminated.
- **Observed Results & Evidence:**
  - 262-char email → HTTP **`400 Bad Request`**; user NOT created in DB (`overlong_user_created: false`), zero confirmation email sent.
  - 65-char local-part email → HTTP **`400 Bad Request`** (RFC 5321 local-part `<= 64` enforced).
  - Valid `corp_claim@secureshop.local` → Registered with hardcoded `role = "customer"`; `GET /admin/` returned HTTP **`403 Forbidden`** and logged `RBAC_VIOLATION (HIGH)`.
- **Business and Technical Impact:** Zero residual impact. Both boundary validation (`SR-3`) and explicit DB role-based access control (`SR-4`) are independently enforced (defense-in-depth).
- **Exploitability Analysis:** Not exploitable. Even if a user holds an `@secureshop.local` email address, `admin_required()` checks `g.user.role != "admin"` exclusively.
- **Remediation Recommendations:** Maintain strict pre-persistence validation and explicit RBAC; ensure PostgreSQL `VARCHAR(254)` constraint is retained in future containerized deployments.
- **Remediation Implementation Guidance:** No code changes required (`utils.py:65-83` and `utils.py:466-486` verified compliant).
- **References:** RFC 5321 §4.5.3.1, CWE-222, OWASP WSTG-INPV-12, `ProtectedVuln.md` §1.3.

---

### PT-04 (1.4): Insufficient Workflow Validation (Checkout/Payment Bypass via Request Replay)

- **Finding ID:** `PT-04` (Maps to `Vulnerabilities.md` §1.4 & `Requirements.md` `SR-5`)
- **Vulnerability Title:** Insufficient Workflow Validation (Checkout/Payment Bypass via Request Replay)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual — Would be **Critical / 9.1** if unmitigated)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-841` (Improper Enforcement of Behavioral Workflow) | `OWASP A04:2021` (Insecure Design)
- **Affected Assets:**
  - `GET / POST /checkout/order-confirmation` (`secureshop/blueprints/checkout.py:249-263`)
  - `GET /checkout/confirmation/<order_id>` (`secureshop/blueprints/checkout.py:266-292`)
  - `POST /checkout/process` (`secureshop/blueprints/checkout.py:108-246`)
- **Vulnerability Description:** Occurs when multi-step checkout fails to verify that the payment step actually completed before rendering or finalizing order confirmation, allowing users to jump directly to confirmation without store-credit deduction.
- **Prerequisites:** Authenticated customer session with items in cart.
- **Technical Discovery Process:** Traced every transition in `checkout.py` (`CART → PENDING_PAYMENT → PAID → CONFIRMED`) and inspected authorization checks on confirmation routes.
- **Validation Approach & Test Conditions:**
  1. Kept an unpaid item (`$34.50`) in `alice`'s active cart.
  2. Sent direct `GET /checkout/order-confirmation` and `POST /checkout/order-confirmation` (with valid CSRF).
  3. Sent `GET /checkout/confirmation/00000000-0000-0000-0000-000000000000` (forged UUID).
  4. Verified zero new `Order` rows were created and `SecurityAuditLog` recorded each attempt.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** All workflow-skipping and forged-receipt attempts returned `403 Forbidden` with zero order creation or unpaid fulfillment.
- **Observed Results & Evidence:**
  - `GET /checkout/order-confirmation` → HTTP **`403 Forbidden`**
  - `POST /checkout/order-confirmation` → HTTP **`403 Forbidden`**
  - `GET /checkout/confirmation/00000000-0000-0000-0000-000000000000` → HTTP **`403 Forbidden`**
  - `orders_created_by_bypass`: `0`
  - `SecurityAuditLog`: 3× `WORKFLOW_BYPASS_BLOCKED (HIGH)` entries logged.
  - *Minor Informational Observation:* `checkout_view()` writes `session["checkout_state"] = "PENDING_PAYMENT"`, which `process_checkout()` does not currently check before processing. While payment deduction and stock checks are still strictly enforced inside `process_checkout()` (so no security bypass exists), verifying `session.get("checkout_state") == "PENDING_PAYMENT"` would make the state machine even tighter.
- **Business and Technical Impact:** Zero financial or inventory integrity loss.
- **Exploitability Analysis:** Not exploitable. Confirmation requires a database `Order` matching `id == order_id`, `user_id == g.user.id`, and `status IN ('PAID', 'CONFIRMED')`.
- **Remediation Recommendations:** Optionally enforce `session.get("checkout_state") == "PENDING_PAYMENT"` at the entry of `process_checkout()` so users must review the checkout summary before submitting payment.
- **Remediation Implementation Guidance:**
  ```python
  if session.get("checkout_state") != "PENDING_PAYMENT":
      flash("Please review your checkout summary before submitting payment.", "warning")
      return redirect(url_for("checkout.checkout_view"))
  ```
- **References:** OWASP WSTG-BUSL-05, CWE-841, `ProtectedVuln.md` §1.4.

---

### PT-05 (1.5): 2FA Broken Logic (Client-Side `verify` Cookie Hijacking & OTP Brute-Force / Residual Exposure)

- **Finding ID:** `PT-05` (Maps to `Vulnerabilities.md` §1.5 & `Requirements.md` `SR-6`)
- **Vulnerability Title:** Residual 2FA Weaknesses: Exposed Demo TOTP Helper, Unauthenticated Mail Outbox & Step-1 Lockout Reset *(Original `verify` Cookie Hijacking & 4-Digit OTP Flaws Mitigated)*
- **Assessment Status:** **PARTIALLY MITIGATED — HIGH RESIDUAL FINDING IDENTIFIED**
- **Severity Level:** **High**
- **CVSS Score & Vector:** **`8.1`** (`CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` — Requires victim password or access to `/auth/outbox`; completely defeats MFA once Step 1 is passed)
- **CWE / OWASP Mapping:** `CWE-287` (Improper Authentication), `CWE-307` (Improper Restriction of Excessive Authentication Attempts), `CWE-200` (Exposure of Sensitive Information) | `OWASP A07:2021` (Identification and Authentication Failures)
- **Affected Assets:**
  - `secureshop/templates/auth/verify_2fa.html:29-33` (renders `user.totp_secret` and `current_totp`)
  - `secureshop/blueprints/auth.py:520-524` (`GET /auth/outbox` unauthenticated)
  - `secureshop/blueprints/auth.py:286-287` (`login()` clears `failed_otp_attempts` and `otp_locked_until`)
- **Vulnerability Description:**
  1. **Controls Verified Working:** Setting a client-side `verify=admin` cookie has **zero effect** (`verify_2fa()` relies exclusively on server-signed `session["pending_2fa_user_id"]`). OTPs were upgraded to 6-digit CSPRNG codes stored as HMAC-SHA256 hashes (`current_otp_hash`), and 5 consecutive invalid OTP attempts trigger HTTP `429` lockout and wipe the active OTP.
  2. **Three Genuine Residual Gaps Discovered During White-Box Audit:**
     - **Gap A — TOTP Secret & Live Code Rendered in 2FA Page HTML:** `auth.py:431` passes `current_totp=get_totp_token(user.totp_secret)` into `verify_2fa.html:32`, which displays both the user's permanent `totp_secret` and the live 6-digit TOTP code directly inside the response page. Anyone who passes Step 1 (password) immediately receives the Step 2 secret and valid TOTP code without owning the second factor.
     - **Gap B — Unauthenticated Global `/auth/outbox` Endpoint:** `GET /auth/outbox` (`auth.py:520-524`) requires no authentication and returns the 30 most recent emails for **all users**, including plaintext 6-digit 2FA OTPs and single-use email verification links.
     - **Gap C — Step-1 Re-Login Clears Active 2FA Lockout (`auth.py:286-287`):** When an account hits 5 failed OTP attempts and `user.otp_locked_until` is set to `now + 300s`, submitting valid Step 1 credentials to `POST /auth/login` immediately executes `user.failed_otp_attempts = 0` and `user.otp_locked_until = None` without checking whether `user.otp_locked_until > now`, prematurely lifting the 2FA lockout cooldown.
- **Prerequisites:**
  - *Gaps A & C:* Possession of a victim's username and password (Step 1).
  - *Gap B:* Unauthenticated network access to `/auth/outbox`.
- **Technical Discovery Process:** Line-by-line review of `auth.py` and `verify_2fa.html` followed by automated dynamic verification assertions in `phase1_audit_runner.py`.
- **Validation Approach & Test Conditions:**
  1. Verified `Cookie: verify=admin` during `alice`'s 2FA flow → confirmed session remained `alice` and `GET /admin/` returned `403`.
  2. Submitted 5 consecutive invalid 6-digit OTPs (`000000`) → confirmed status sequence `[401, 401, 401, 401, 429]` and `alice.otp_locked_until` populated.
  3. Immediately re-submitted Step 1 login (`POST /auth/login`) while `alice.otp_locked_until` was active → observed HTTP `302` redirect to `/auth/verify-2fa` and `alice.otp_locked_until` reset to `None`.
  4. Inspected `GET /auth/verify-2fa` response body for `alice.totp_secret` and live `current_totp` → confirmed both were present in HTML.
  5. Requested `GET /auth/outbox` from a fresh unauthenticated test client → confirmed HTTP `200` containing plaintext 6-digit OTP messages.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary:** Original `verify` cookie hijacking and 4-digit OTP flaws are mitigated, **but** the three residual findings (`Gaps A, B, C`) render MFA bypassable in the current configuration if left enabled outside local testing.
- **Observed Results & Evidence:**
  - `verify_cookie_admin_access_status`: **`403`** *(Mitigated)*
  - `otp_bruteforce_statuses_5_tries`: **`[401, 401, 401, 401, 429]`**; `locked_after_5_failures: true` *(Mitigated)*
  - `RESIDUAL_lockout_cleared_by_step1_relogin`: **`true`** *(Gap C Confirmed)*
  - `RESIDUAL_totp_secret_and_code_leaked_in_verify_2fa_html`: **`true`** *(Gap A Confirmed)*
  - `RESIDUAL_unauthenticated_outbox_exposes_otp`: **`true`** *(Gap B Confirmed)*
- **Business and Technical Impact:** In any non-localhost deployment, Gaps A & B completely nullify the second authentication factor (reducing MFA to single-factor password auth), while Gap C weakens OTP brute-force lockout enforcement.
- **Exploitability Analysis:** High practical exploitability for Gaps A & B if `/auth/outbox` and the demo helper box remain enabled in production; Medium for Gap C (requires knowing the victim's password and is still bounded by the 20/min IP rate limit on `/auth/login`).
- **Remediation Recommendations:**
  1. Remove `user.totp_secret` and `current_totp` from `verify_2fa.html` (only display the TOTP secret once during initial enrollment inside an authenticated session).
  2. Gate `/auth/outbox` behind an explicit `DEBUG_MAIL_OUTBOX=true` environment flag disabled by default (or require `admin_required` + localhost-only binding), using MailHog/Mailpit in local dev instead.
  3. In `auth.py:login()`, check `if user.otp_locked_until and now < user.otp_locked_until:` and reject Step 1 with HTTP `429` instead of resetting `otp_locked_until`.
- **Remediation Implementation Guidance:**
  ```python
  # In secureshop/blueprints/auth.py inside login() BEFORE issuing a new OTP:
  if user.otp_locked_until:
      otp_lock = user.otp_locked_until
      if otp_lock.tzinfo is None:
          otp_lock = otp_lock.replace(tzinfo=timezone.utc)
      if now < otp_lock:
          flash("2FA verification is temporarily locked. Please wait before signing in again.", "danger")
          return render_template("auth/login.html", next_url=next_url), 429

  # In mail_outbox():
  if not current_app.config.get("ENABLE_DEMO_OUTBOX", False):
      abort(404)
  ```
- **References:** OWASP WSTG-ATHN-11, CWE-287, CWE-307, `ProtectedVuln.md` §1.5.

---

### PT-06 (2.1): Account Takeover (ATO)

- **Finding ID:** `PT-06` (Maps to `Vulnerabilities.md` §2.1)
- **Vulnerability Title:** Account Takeover (ATO) — Residual Risk via Exposed MFA Helpers & Unvalidated Session Context
- **Assessment Status:** **PARTIALLY MITIGATED — HIGH RESIDUAL RISK (Linked to PT-05)**
- **Severity Level:** **High** *(Driven by PT-05 MFA helper exposure; all other ATO vectors passed)*
- **CVSS Score & Vector:** **`7.5`** (`CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` — Contingent on credential reuse/leak + PT-05)
- **CWE / OWASP Mapping:** `CWE-287` (Improper Authentication), `CWE-384` (Session Fixation), `CWE-613` (Insufficient Session Expiration) | `OWASP A07:2021`
- **Affected Assets:**
  - `POST /auth/login`, `POST /auth/verify-2fa`, `GET /auth/outbox` (`secureshop/blueprints/auth.py`)
  - `POST /account/change-password` (`secureshop/blueprints/account.py:104-150`)
  - `create_server_session()` & `load_logged_in_user()` (`secureshop/utils.py:371-453`)
- **Vulnerability Description:** Evaluates end-to-end Account Takeover resilience across password brute-force, dual-use password reset abuse, CSRF, session hijacking/fixation, and MFA bypass.
- **Prerequisites:** Target username/email (or compromised password / stolen session token).
- **Technical Discovery Process:** Audited authentication, password management, and session validation logic end-to-end across `auth.py`, `account.py`, and `utils.py`.
- **Validation Approach & Test Conditions:**
  1. Sent 6 sequential failed password logins targeting `corp_claim` to validate account lockout.
  2. Authenticated as `alice` and submitted `POST /account/change-password` targeting `username=admin` with an invalid `current_password`.
  3. Audited `load_logged_in_user()` (`utils.py:423-453`) to verify whether `UserSession.ip_address` and `UserSession.user_agent_hash` stored at creation (`utils.py:385-386`) are validated on subsequent requests.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary:**
  - **Passed Controls:** Password brute-force locked out on attempt 6 (`429`), dual-use password reset ATO completely blocked (`400` + `DUAL_USE_ATO_BLOCKED` logged, `admin` password unchanged), session token regenerated on login, and all active sessions revoked upon password change (`revoke_all_user_sessions()`).
  - **Residual Findings:**
    1. *High (Inherited from PT-05):* Exposed TOTP demo helper and unauthenticated `/auth/outbox` weaken MFA protection against compromised passwords.
    2. *Low (Defense-in-Depth):* `UserSession` records `ip_address` and `user_agent_hash` during `create_server_session()`, but `load_logged_in_user()` never compares them against incoming requests, missing an opportunity to detect stolen-cookie replay from a different client.
- **Observed Results & Evidence:**
  - `password_bruteforce_6_tries_statuses`: **`[401, 401, 401, 401, 401, 429]`** *(Passed)*
  - `dual_use_change_pwd_status`: **`400`**; `admin_pwd_still_intact`: **`true`**; `dual_use_audit_logged`: **`true`** *(Passed)*
  - `UserSession` binding audit: `utils.py:423-453` checks `is_active` and `expires_at` only (no `user_agent_hash` check).
- **Business and Technical Impact:** Resolving PT-05 closes the primary High residual ATO vector; validating `user_agent_hash` adds strong post-compromise session-hijacking detection.
- **Exploitability Analysis:** Direct password brute-force and dual-use reset are **Not Exploitable**. End-to-end ATO requires obtaining a valid password out-of-band and leveraging PT-05.
- **Remediation Recommendations:**
  1. Apply all remediations in `PT-05` immediately.
  2. Compare `record.user_agent_hash` in `load_logged_in_user()` (invalidate session and log `SESSION_ANOMALY` on mismatch).
- **Remediation Implementation Guidance:**
  ```python
  # Inside load_logged_in_user() in secureshop/utils.py:
  current_ua_hash = hashlib.sha256((request.headers.get("User-Agent") or "").encode("utf-8")).hexdigest()
  if record.user_agent_hash and not hmac.compare_digest(record.user_agent_hash, current_ua_hash):
      record.is_active = False
      db.session.commit()
      session.clear()
      log_security_event("SESSION_HIJACK_SUSPECTED", "User-Agent mismatch; session revoked", severity="HIGH")
      return
  ```
- **References:** OWASP Session Management Cheat Sheet, CWE-287, CWE-384, `ProtectedVuln.md` §2.1.

---

### PT-07 (2.2): Automated Bot / Credential Pasting

- **Finding ID:** `PT-07` (Maps to `Vulnerabilities.md` §2.2)
- **Vulnerability Title:** Automated Bot / Credential Pasting — Detect-Only Posture & Client Telemetry Omission Gap
- **Assessment Status:** **PARTIALLY MITIGATED — MEDIUM RESIDUAL GAP**
- **Severity Level:** **Medium**
- **CVSS Score & Vector:** **`5.3`** (`CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:N` — Behavioral bot detection bypassed by omitting telemetry; detected bots not blocked)
- **CWE / OWASP Mapping:** `CWE-799` (Improper Control of Interaction Frequency), `CWE-602` (Client-Side Enforcement of Server-Side Security) | `OWASP Automated Threats OAT-008` (Credential Stuffing)
- **Affected Assets:**
  - `secureshop/static/js/security_telemetry.js:1-30`
  - `analyze_keystroke_intervals()` (`secureshop/utils.py:169-211`)
  - `POST /auth/login` (`secureshop/blueprints/auth.py:222-223, 269-276`)
- **Vulnerability Description:** Evaluates whether automated bots or credential-pasting tools are accurately detected and mitigated during login.
- **Prerequisites:** Valid credentials submitted via automated HTTP client or clipboard paste.
- **Technical Discovery Process:** Inspected `security_telemetry.js`, `analyze_keystroke_intervals()`, and `auth.py:269-276`.
- **Validation Approach & Test Conditions:**
  1. Submitted login with `is_pasted=1` (clipboard paste simulation).
  2. Submitted login with robotic timing intervals `[4, 5, 4, 5, 4]` (`mean=4.4ms < 20ms`).
  3. Submitted login with omitted/empty telemetry (`keystroke_intervals="[]"`, `is_pasted="0"`), simulating a headless script ignoring JS.
- **Tools Used:** Python 3.12, Flask `test_client()`, `SecurityAuditLog` database inspection.
- **Verification Summary:**
  - **Working Controls:** Pasted credentials (`is_pasted=1`) and ultra-fast/zero-variance intervals (`mean=4.4ms`) are reliably detected, logged as `BEHAVIORAL_ANOMALY (WARNING)`, and blocked from updating the user's behavioral baseline.
  - **Two Residual Gaps Identified:**
    1. *Detect-Only Enforcement:* When `behavior["trusted"]` is `False`, `auth.py:269-276` logs a warning but still returns HTTP `302` to `/auth/verify-2fa` without blocking, throttling further, or requiring a stronger challenge (e.g., passkey or CAPTCHA).
    2. *Telemetry Omission Bypass (`utils.py:194-196`):* If an automated client omits `keystroke_intervals` (or submits `[]` with `is_pasted=0`), `analyze_keystroke_intervals()` returns `{"trusted": True, "anomaly": None}` and logs **nothing**.
- **Observed Results & Evidence:**
  - `paste_step1_status`: `302`; `paste_step2_status`: `302` (allowed through while logged: `Detected automated_bot_or_paste (mean=0.0ms); profile update suppressed & MFA enforced`).
  - `fast_bot_step1_status`: `302` (logged: `Detected automated_bot_or_paste (mean=4.4ms); profile update suppressed & MFA enforced`).
  - `omission_triggered_anomaly`: **`false`** (zero `BEHAVIORAL_ANOMALY` entry when `intervals=[]`).
- **Business and Technical Impact:** Automated credential-stuffing bots that do not execute browser JavaScript evade behavioral anomaly logging entirely, reducing Blue Team visibility.
- **Exploitability Analysis:** Easy for automated scripts (simply omit hidden telemetry fields); however, overall credential stuffing remains constrained by IP rate limiting (`20/min`), per-account lockout (`5` failures), CSRF tokens, and (once PT-05 is fixed) MFA.
- **Remediation Recommendations:**
  1. Treat missing/empty `keystroke_intervals` on non-API browser logins as `anomaly="missing_telemetry"` (`trusted=False`) so automated non-JS clients are logged in `SecurityAuditLog`.
  2. On detected bot/paste anomalies, tighten rate-limit buckets, notify the user via email alert, and require hardware passkey / elevated verification rather than silent pass-through.
- **Remediation Implementation Guidance:**
  ```python
  # In analyze_keystroke_intervals() (secureshop/utils.py:194):
  if not intervals:
      return {"trusted": False, "anomaly": "missing_keystroke_telemetry", "mean_ms": None, "std_ms": None}
  ```
- **References:** OWASP Automated Threat Handbook (OAT-008), CWE-799, `ProtectedVuln.md` §2.2.

---

### PT-08 (2.3): Imposter / Unfamiliar Manual Typing

- **Finding ID:** `PT-08` (Maps to `Vulnerabilities.md` §2.3)
- **Vulnerability Title:** Imposter / Unfamiliar Manual Typing — Z-Score Detection Verified; Detect-Only Residual Gap
- **Assessment Status:** **PARTIALLY MITIGATED — LOW RESIDUAL GAP**
- **Severity Level:** **Low**
- **CVSS Score & Vector:** **`3.7`** (`CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:L/A:N`)
- **CWE / OWASP Mapping:** `CWE-287` (Improper Authentication), `CWE-778` (Insufficient Logging / Alerting Action) | `OWASP A07:2021`
- **Affected Assets:**
  - `analyze_keystroke_intervals()` (`secureshop/utils.py:204-211`)
  - `POST /auth/login` (`secureshop/blueprints/auth.py:269-276`)
- **Vulnerability Description:** Tests whether a human imposter typing stolen credentials with a significantly different manual typing cadence than the account owner is flagged and prevented from silently authenticating.
- **Prerequisites:** Victim user has established a trusted behavioral baseline (`keystroke_sample_count >= 3`); imposter possesses victim password.
- **Technical Discovery Process:** Reviewed Z-score comparison formula (`abs(mean_ms - user.keystroke_mean_ms) / max(user.keystroke_std_ms, 35.0) > 3.0`) and login flow handling.
- **Validation Approach & Test Conditions:**
  1. Enrolled `alice` with 3 trusted logins around `~119ms` (`baseline: mean=118.98ms, std=25.0ms, samples=5`).
  2. Submitted an imposter manual login with slow unfamiliar cadence `[380, 420, 410, 390, 400]` (`mean=400.0ms`, `z-score = (400 - 118.98) / 35.0 = 8.03 > 3.0`).
  3. Verified `SecurityAuditLog` classification, baseline preservation, and response behavior.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary:** Imposter manual typing is accurately detected mathematically (`imposter_typing_pattern` logged) and excluded from baseline learning, but inherits the detect-only posture (allows login to proceed to standard 2FA without sending a security alert email or enforcing step-up WebAuthn) and has a 3-login cold-start enrollment window.
- **Observed Results & Evidence:**
  - `baseline_before_imposter`: `mean=118.98ms, std=25.0ms, sample_count=5`
  - `imposter_logged`: **`true`** (`Detected imposter_typing_pattern (mean=400.0ms); profile update suppressed & MFA enforced`)
  - `imposter_step1_status`: `302`; `imposter_step2_status`: `302` (no out-of-band security alert email dispatched).
- **Business and Technical Impact:** Provides accurate Blue Team detection telemetry, but without active step-up or user alert emails, an imposter who bypasses MFA faces no additional friction.
- **Exploitability Analysis:** Low standalone risk once `PT-05` is fixed, since MFA blocks password-only imposters.
- **Remediation Recommendations:** Dispatch an automated `"Unusual Login Pattern Detected"` email notification to the user when `imposter_typing_pattern` fires, and require hardware passkey / step-up verification if enrolled.
- **Remediation Implementation Guidance:**
  ```python
  if behavior["anomaly"] == "imposter_typing_pattern":
      send_system_email(
          recipient=user.email,
          subject="SecureShop Security Alert - Unusual Login Typing Pattern",
          body=f"An unusual typing cadence was detected during login from {server_region}. If this was not you, change your password immediately.",
          category="security_alert",
      )
  ```
- **References:** NIST SP 800-63B (Authenticator Assurance & Risk Signals), `ProtectedVuln.md` §2.3.

---

### PT-09 (2.4): Behavioral Profile Poisoning (Learning from Untrusted Logins)

- **Finding ID:** `PT-09` (Maps to `Vulnerabilities.md` §2.4)
- **Vulnerability Title:** Behavioral Profile Poisoning (Learning from Untrusted Logins)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-840` (Business Logic Errors), `CWE-345` (Insufficient Verification of Data Authenticity) | `OWASP A04:2021`
- **Affected Assets:**
  - `update_trusted_keystroke_profile()` (`secureshop/utils.py:214-227`)
  - `POST /auth/login` & `POST /auth/verify-2fa` (`secureshop/blueprints/auth.py:317-320, 397-403`)
- **Vulnerability Description:** In flawed behavioral authentication systems, submitting anomalous typing patterns during failed logins, unverified Step-1 logins, or flagged bot/imposter sessions overwrites or drags the user's stored biometric baseline toward the attacker's cadence.
- **Prerequisites:** Existing user with established baseline (`keystroke_sample_count >= 3`).
- **Technical Discovery Process:** Audited every write to `user.keystroke_mean_ms`, `user.keystroke_std_ms`, and `user.keystroke_sample_count` across the entire repository.
- **Validation Approach & Test Conditions:**
  1. Recorded `alice`'s trusted baseline (`mean=118.98ms, std=25.0ms, samples=5`).
  2. Completed full logins with `is_pasted=1` (`mean=0ms`) and imposter typing (`mean=400ms`).
  3. Inspected `alice`'s database columns after each login to confirm zero drift.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Profile updates occur **strictly** after full MFA verification **and** only when `session["pending_behavior_trusted"] == True`, using a bounded exponential moving average (`alpha = 0.2`).
- **Observed Results & Evidence:**
  - `baseline_after_3_trusted`: `[118.98, 25.0, 5]`
  - `baseline_after_paste_login`: **`[118.98, 25.0, 5]`** *(Zero drift)*
  - `baseline_after_imposter_login`: **`[118.98, 25.0, 5]`** *(Zero drift)*
  - `profile_poisoned`: **`false`**
- **Business and Technical Impact:** Zero poisoning impact from failed, unverified, pasted, or anomalous logins.
- **Exploitability Analysis:** Not exploitable via untrusted or anomalous logins. *(Informational note: A long-running attacker who already holds valid MFA could theoretically attempt very slow sub-threshold drift `< 3.0σ` over many sessions; tightening `alpha` to `0.1` and capping per-session delta further reduces drift velocity.)*
- **Remediation Recommendations:** Maintain strict post-MFA trusted-only gating; optionally clamp per-update mean shift to `±15ms`.
- **Remediation Implementation Guidance:** No mandatory fix required (`utils.py:214-227` and `auth.py:397-403` verified effective).
- **References:** CWE-345, `ProtectedVuln.md` §2.4.

---

### PT-10 (2.5): Sensitive Keystroke Data Exposure

- **Finding ID:** `PT-10` (Maps to `Vulnerabilities.md` §2.5)
- **Vulnerability Title:** Sensitive Keystroke Data Exposure
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-532` (Insertion of Sensitive Information into Log File), `CWE-312` (Cleartext Storage of Sensitive Information) | `OWASP A02:2021`, `A09:2021`
- **Affected Assets:**
  - `secureshop/static/js/security_telemetry.js:1-30`
  - `secureshop/models.py:12-61, 107-116` (`User`, `SecurityAuditLog`)
  - `POST /auth/login` (`secureshop/blueprints/auth.py:222-223`)
- **Vulnerability Description:** Poorly designed behavioral keystroke loggers capture `event.key` or raw typed characters alongside timing telemetry, effectively creating a built-in password keylogger that exposes user credentials in HTTP payloads, database tables, or log endpoints.
- **Prerequisites:** Access to login page JavaScript, HTTP traffic, database schema, or `/auth/telemetry-logs`.
- **Technical Discovery Process:** Inspected every line of `security_telemetry.js`, verified all columns of `User` and `SecurityAuditLog`, and tested for any exposed telemetry endpoints.
- **Validation Approach & Test Conditions:**
  1. Verified `security_telemetry.js` `keydown` handler takes zero event arguments (`function ()`) and records only `Math.round(now - lastTimestamp)` bounded to `0..5000ms`.
  2. Verified `GET /auth/telemetry-logs` returns HTTP `404 Not Found`.
  3. Inspected all columns on `User` and all rows in `SecurityAuditLog` after multiple logins to confirm zero raw password or character data exists anywhere.
- **Tools Used:** Static JS/Python audit, Python 3.12, Flask `test_client()`, SQLAlchemy schema introspection.
- **Verification Summary (Defensive Proof):** Only anonymized numeric inter-key timing deltas are transmitted and only aggregate `mean_ms`/`std_ms` statistics are stored; zero raw characters or passwords ever touch logs or telemetry columns.
- **Observed Results & Evidence:**
  - `GET /auth/telemetry-logs` → HTTP **`404 Not Found`**
  - `raw_password_found_in_audit_logs`: **`false`**
  - `User` table schema contains only `keystroke_mean_ms`, `keystroke_std_ms`, `keystroke_sample_count` (zero raw keystroke columns).
- **Business and Technical Impact:** Full privacy compliance; eliminates credential exposure via telemetry subsystem.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Maintain strict privacy-by-design rule: never access `event.key`/`event.code` in `security_telemetry.js` and never log request body parameters in audit logs.
- **Remediation Implementation Guidance:** No code changes required (`security_telemetry.js:15-26` verified clean).
- **References:** OWASP Logging Cheat Sheet, CWE-532, `ProtectedVuln.md` §2.5.

---

### PT-11 (2.6): Plaintext / Weak Password Storage (Lab 4)

- **Finding ID:** `PT-11` (Maps to `Vulnerabilities.md` §2.6 & `Requirements.md` `SR-7`)
- **Vulnerability Title:** Plaintext / Weak Password Storage
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification; Informational Note on Seed File)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-256` (Plaintext Storage of a Password), `CWE-916` (Use of Password Hash With Insufficient Computational Effort) | `OWASP A02:2021` (Cryptographic Failures)
- **Affected Assets:**
  - `User.set_password()` & `User.check_password()` (`secureshop/models.py:62-76`)
  - `secureshop/seed.py:20, 32`
  - `secureshop/templates/base.html`, `secureshop/templates/auth/login.html`
- **Vulnerability Description:** Storing passwords in plaintext, reversible encryption, or fast unsalted hashes (`MD5`/`SHA-1`) allows immediate credential recovery if the database is leaked.
- **Prerequisites:** Database read access or exposure of backup/template files.
- **Technical Discovery Process:** Inspected `User` model methods, database column list, template files, `/backup` endpoint check, and live stored hash values for `admin` and `alice`.
- **Validation Approach & Test Conditions:**
  1. Inspected `admin.password_hash` and `alice.password_hash` in SQLite.
  2. Verified bcrypt algorithm prefix (`$2b$12$`), unique per-user 22-character salts, and absence of any `plaintext_password` column.
  3. Verified `GET /backup` returns `404` and confirmed `base.html` and `login.html` contain zero hardcoded credentials.
- **Tools Used:** Python 3.12, SQLAlchemy introspection, Flask `test_client()`.
- **Verification Summary (Defensive Proof):** All passwords are stored strictly as salted **bcrypt (cost factor 12)** hashes with unique per-user salts; no plaintext storage or backup exposure exists.
- **Observed Results & Evidence:**
  - `admin_hash_prefix`: **`$2b$12$`**; `alice_hash_prefix`: **`$2b$12$`**
  - `hashes_are_bcrypt_cost12`: **`true`**; `salts_unique`: **`true`**
  - `plaintext_column_exists`: **`false`**; `GET /backup`: **`404`**
  - *Informational Observation:* `secureshop/seed.py` contains hardcoded lab bootstrap passwords (`AdminPass123!`, `CustomerPass123!`) for academic grading convenience; for production deployment, seed credentials should be loaded from environment variables or randomly generated on first boot.
- **Business and Technical Impact:** Offline brute-force resistance meets OWASP Password Storage Cheat Sheet standards.
- **Exploitability Analysis:** Not exploitable in runtime storage.
- **Remediation Recommendations:** Externalize bootstrap credentials in `seed.py` via `os.environ` before any non-lab deployment and disable automatic default user seeding when `FLASK_ENV=production`.
- **Remediation Implementation Guidance:**
  ```python
  admin_pw = os.environ.get("INITIAL_ADMIN_PASSWORD")
  if admin_pw:
      admin.set_password(admin_pw)
  ```
- **References:** OWASP Password Storage Cheat Sheet, CWE-916, `ProtectedVuln.md` §2.6.

---

### PT-12 (2.7): Password Phishing

- **Finding ID:** `PT-12` (Maps to `Vulnerabilities.md` §2.7)
- **Vulnerability Title:** Password Phishing — Redirect & Clickjacking Defenses Verified; Passkey UI Enhancement Recommended
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification; Low Enhancement Note)**
- **Severity Level:** Low *(Enhancement opportunity to surface WebAuthn Passkey UI on login page)*
- **CVSS Score & Vector:** `3.1` (`CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:L/I:N/A:N` — Residual human phishing exposure without WebAuthn UI)
- **CWE / OWASP Mapping:** `CWE-601` (URL Redirection to Untrusted Site), `CWE-1021` (Improper Restriction of Rendered UI Layers / Frames) | `OWASP A01:2021`, `A07:2021`
- **Affected Assets:**
  - `secureshop/__init__.py:72-87` (Response security headers)
  - `is_safe_redirect_url()` & `safe_redirect_target()` (`secureshop/utils.py:91-109`)
  - `POST /auth/login`, `POST /newsletter/subscribe`, `/auth/passkey/*`
- **Vulnerability Description:** Attackers abuse open redirects on trusted domains, iframe clickjacking overlays, and form-action hijacking to harvest user passwords via phishing, and exploit password-only flows that lack cryptographic origin binding.
- **Prerequisites:** User tricked into clicking a crafted link or visiting an attacker-controlled page framing SecureShop.
- **Technical Discovery Process:** Inspected HTTP security headers across login and public routes, tested open-redirect vectors on `next` parameters, verified `/redirect` returns `404`, and checked Passkey backend vs. UI coverage.
- **Validation Approach & Test Conditions:**
  1. Inspected `GET /auth/login` headers for `X-Frame-Options` and `Content-Security-Policy` (`frame-ancestors`, `form-action`).
  2. Submitted external redirect targets (`https://evil-phish.example/login` and protocol-relative `//evil-phish.example/login`) via `next` parameter on `POST /newsletter/subscribe`.
  3. Verified `GET /redirect?url=https://evil.example` returns `404`.
- **Tools Used:** Python 3.12, Flask `test_client()`, HTTP header inspection.
- **Verification Summary (Defensive Proof):** Open redirects, clickjacking frames, and external form-action exfiltration are all strictly blocked. Backend Ed25519 Passkey verification exists (`/auth/passkey/challenge`, `/auth/passkey/verify`), though no browser `navigator.credentials.get()` UI button is wired on `login.html` yet.
- **Observed Results & Evidence:**
  - `X-Frame-Options`: **`DENY`**
  - `Content-Security-Policy`: includes **`frame-ancestors 'none'; base-uri 'self'; form-action 'self';`**
  - `newsletter_https_redirect_location`: **`/`** *(External host stripped/rejected)*
  - `newsletter_proto_rel_redirect_location`: **`/`** *(Protocol-relative host stripped/rejected)*
  - `GET /redirect?url=https://evil.example` → HTTP **`404`**
- **Business and Technical Impact:** SecureShop cannot be abused as a trusted open-redirect relay or embedded in a phishing iframe.
- **Exploitability Analysis:** Application-assisted phishing (redirect/framing) is **Not Exploitable**. External lookalike domain phishing can be further neutralized by wiring the existing backend Passkey endpoints to a FIDO2 browser UI button.
- **Remediation Recommendations:**
  1. Add a `"Sign in with Passkey"` button on `login.html` invoking the browser WebAuthn API against `/auth/passkey/challenge` and `/auth/passkey/verify`.
  2. Set `SESSION_COOKIE_SECURE=true` when deployed behind HTTPS/TLS.
- **Remediation Implementation Guidance:** Wire an external static JS module (`static/js/passkey_auth.js`, compliant with `script-src 'self'`) to invoke `navigator.credentials.get()` using challenges from `POST /auth/passkey/challenge`.
- **References:** W3C WebAuthn Level 2, OWASP Clickjacking Defense Cheat Sheet, CWE-601, `ProtectedVuln.md` §2.7.

---

### PT-13 (2.8): Remote / Out-of-Region Logins

- **Finding ID:** `PT-13` (Maps to `Vulnerabilities.md` §2.8)
- **Vulnerability Title:** Remote / Out-of-Region Logins — Global Socket-IP Block Verified; Per-User Region Policy Unused & Heuristic GeoIP Gap
- **Assessment Status:** **PARTIALLY MITIGATED — MEDIUM RESIDUAL GAP**
- **Severity Level:** **Medium**
- **CVSS Score & Vector:** **`5.3`** (`CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:N`)
- **CWE / OWASP Mapping:** `CWE-863` (Incorrect Authorization), `CWE-290` (Authentication Bypass by Spoofing — Defended for headers, gap in IP mapping) | `OWASP A01:2021`, `A07:2021`
- **Affected Assets:**
  - `resolve_server_side_region()` & `check_context_access_policy()` (`secureshop/utils.py:233-268`)
  - `User.allowed_region` (`secureshop/models.py:50`)
  - `POST /auth/passkey/verify` (`secureshop/blueprints/auth.py:456-498`)
- **Vulnerability Description:** Evaluates whether logins from unauthorized geographic regions are blocked using trustworthy server-side IP attribution rather than spoofable client headers or GPS coordinates.
- **Prerequisites:** Login attempt originating from an out-of-region public IP address.
- **Technical Discovery Process:** Audited `get_client_ip()`, `resolve_server_side_region()`, `check_context_access_policy()`, and `User.allowed_region` usage across all authentication endpoints.
- **Validation Approach & Test Conditions:**
  1. Sent `POST /auth/login` from foreign socket IP `185.220.101.1` (`FOREIGN-UNTRUSTED`) while injecting spoofed headers (`X-Forwarded-For: 127.0.0.1`, `X-Region: US-EAST`) and spoofed form fields (`region=LOCAL`, `gps_coords=40.7128,-74.0060`).
  2. Sent `POST /auth/login` from `8.8.8.8` (`US-EAST`) for user `alice`, whose database attribute is `alice.allowed_region = "LOCAL"`.
  3. Tested RFC 5737 test IP `203.0.113.50` and inspected Python `ipaddress.is_private` behavior.
- **Tools Used:** Python 3.12, Flask `test_client()` (`environ_base={"REMOTE_ADDR": ...}`), `SecurityAuditLog` inspector.
- **Verification Summary:**
  - **Working Controls:** Connections from `185.220.101.1` were strictly blocked with HTTP **`403 Forbidden`** and logged (`CONTEXT_POLICY_BLOCK (HIGH)`), completely ignoring spoofed `X-Forwarded-For`, `X-Region`, `region`, and `gps_coords` values!
  - **Three Residual Gaps Discovered:**
    1. *Per-User Region Column Not Enforced:* `User.allowed_region` defaults to `"LOCAL"` (`models.py:50`), yet `check_context_access_policy(user)` checks only the global `ALLOWED_REGIONS` list—so `alice` (`allowed_region="LOCAL"`) was allowed to log in from `8.8.8.8` (`US-EAST`, HTTP `302`).
    2. *Simulated First-Octet GeoIP Heuristic (`utils.py:243-248`):* `resolve_server_side_region()` maps first octets `1–99` to `US-EAST` and `100–169` to `EU-WEST`, which is suitable only for offline lab demonstrations and would misclassify many real-world foreign IP ranges in production.
    3. *Passkey Endpoint Missing Context Check:* `/auth/passkey/verify` creates a session without calling `check_context_access_policy(user)`.
- **Observed Results & Evidence:**
  - `foreign_ip_185_status`: **`403`**; log: `CONTEXT_POLICY_BLOCK (HIGH) ip=185.220.101.1: Login blocked: out-of-region IP detected (FOREIGN-UNTRUSTED).`
  - `alice_allowed_region_col`: **`"LOCAL"`**
  - `us_east_ip_8_status_for_local_user`: **`302`** (redirected to `/auth/verify-2fa` — per-user restriction ignored).
- **Business and Technical Impact:** Header/GPS spoofing is fully defeated, but per-user regional geofencing is currently ineffective and production deployments require an authoritative GeoIP database.
- **Exploitability Analysis:** Medium — An attacker authenticating from any IP whose first octet is `1–169` bypasses both global and per-user `LOCAL` region restrictions.
- **Remediation Recommendations:**
  1. Enforce `user.allowed_region` inside `check_context_access_policy(user)` (in addition to global `ALLOWED_REGIONS`).
  2. Replace the first-octet stub with an offline **MaxMind GeoLite2-Country** (`.mmdb`) lookup for production.
  3. Call `check_context_access_policy(user)` inside `passkey_verify()` before calling `create_server_session(user)`.
- **Remediation Implementation Guidance:**
  ```python
  # Inside check_context_access_policy(user) in secureshop/utils.py:
  if user.allowed_region and server_region not in ("LOCAL", user.allowed_region.upper()):
      return False, server_region, f"Login blocked: IP region ({server_region}) not permitted for this account."
  ```
- **References:** NIST SP 800-207 (Zero Trust Architecture), CWE-863, `ProtectedVuln.md` §2.8.

---

### PT-14 (2.9): Off-Hours Access

- **Finding ID:** `PT-14` (Maps to `Vulnerabilities.md` §2.9)
- **Vulnerability Title:** Off-Hours Access — Authoritative Server UTC Clock Enforced When Enabled; Disabled by Default & Omitted on Passkey Verify
- **Assessment Status:** **PARTIALLY MITIGATED — LOW RESIDUAL GAP**
- **Severity Level:** **Low**
- **CVSS Score & Vector:** **`3.1`** (`CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:L/A:N`)
- **CWE / OWASP Mapping:** `CWE-863` (Incorrect Authorization), `CWE-284` (Improper Access Control) | `OWASP A01:2021`
- **Affected Assets:**
  - `check_context_access_policy()` (`secureshop/utils.py:251-268`)
  - `config.py:49-51` (`ENFORCE_BUSINESS_HOURS`, `ALLOWED_LOGIN_HOUR_START`, `ALLOWED_LOGIN_HOUR_END`)
  - `POST /auth/passkey/verify` (`secureshop/blueprints/auth.py:456-498`)
- **Vulnerability Description:** Attackers operating outside normal business hours (or spoofing client-supplied timestamps/timezone parameters) attempt unauthorized logins when defenders are offline.
- **Prerequisites:** Login attempt occurring outside configured UTC operating hours.
- **Technical Discovery Process:** Audited `config.py:49-51`, `utils.py:262-266`, and `auth.py` login vs. passkey authentication handlers.
- **Validation Approach & Test Conditions:**
  1. Inspected default configuration (`ENFORCE_BUSINESS_HOURS = False`, window `0..23`).
  2. Enabled `ENFORCE_BUSINESS_HOURS = True` with an allowed UTC window strictly excluding the current server UTC hour, and submitted `POST /auth/login` with a spoofed `client_hour` parameter set inside the allowed window.
  3. Audited `passkey_verify()` to verify whether contextual business-hours policies apply to passkey logins.
- **Tools Used:** Python 3.12, Flask `test_client()`, `SecurityAuditLog` inspector.
- **Verification Summary:** When enabled, the server evaluates time exclusively via `utcnow().hour`, completely ignores spoofed `client_hour` parameters, returns `403 Forbidden`, and logs `CONTEXT_POLICY_BLOCK (HIGH)`. However, two minor gaps remain: (a) enforcement defaults to disabled (`0..23`), even for privileged `admin` logins; and (b) `/auth/passkey/verify` does not call `check_context_access_policy()`.
- **Observed Results & Evidence:**
  - `default_enforce_business_hours`: **`false`**
  - `when_enabled_offhours_status`: **`403`**; `client_hour_spoof_ignored`: **`true`**
  - `SecurityAuditLog`: `Login blocked: off-hours access attempt at 07:00 UTC.`
- **Business and Technical Impact:** Standard 24/7 storefront customers legitimately shop at any hour, so disabling global enforcement by default is reasonable; however, enforcing business-hours restrictions or alerts on `role == 'admin'` accounts and passkey routes strengthens privileged-access governance.
- **Exploitability Analysis:** Low — Requires valid credentials and applies only when an organization mandates off-hours login restrictions.
- **Remediation Recommendations:**
  1. Invoke `check_context_access_policy(user)` inside `passkey_verify()` prior to `create_server_session(user)`.
  2. Support role-specific enforcement (e.g., always alert or enforce business hours for `admin` accounts via `ENFORCE_ADMIN_BUSINESS_HOURS=true`).
- **Remediation Implementation Guidance:**
  ```python
  # Inside passkey_verify() in secureshop/blueprints/auth.py:
  ctx_ok, server_region, ctx_reason = check_context_access_policy(user)
  if not ctx_ok:
      log_security_event("CONTEXT_POLICY_BLOCK", ctx_reason, severity="HIGH", username=user.username)
      return jsonify({"error": ctx_reason}), 403
  ```
- **References:** NIST SP 800-53 (AC-2(11) Usage Conditions), CWE-863, `ProtectedVuln.md` §2.9.

---

### PT-15 (2.10): Coordinate / GPS Spoofing

- **Finding ID:** `PT-15` (Maps to `Vulnerabilities.md` §2.10)
- **Vulnerability Title:** Coordinate / GPS Spoofing
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-602` (Client-Side Enforcement of Server-Side Security), `CWE-290` (Authentication Bypass by Spoofing) | `OWASP A04:2021`
- **Affected Assets:**
  - `get_client_ip()` & `check_context_access_policy()` (`secureshop/utils.py:43-45, 233-268`)
  - `apply_security_headers()` (`secureshop/__init__.py:74` — `Permissions-Policy: geolocation=()`)
- **Vulnerability Description:** Applications that trust browser-submitted GPS coordinates (`gps_coords`, `latitude`, `longitude`) or HTTP proxy headers (`X-GPS-Coords`, `X-Region`, `X-Forwarded-For`) allow attackers to spoof a trusted physical location.
- **Prerequisites:** Out-of-region login request carrying forged location parameters/headers.
- **Technical Discovery Process:** Audited all request input parsing in `auth.py` and `utils.py`, plus HTTP `Permissions-Policy` response headers.
- **Validation Approach & Test Conditions:**
  1. Sent `POST /auth/login` from foreign socket IP `185.220.101.1` while attaching spoofed form fields (`gps_coords=40.7128,-74.0060`, `latitude=40.7128`, `longitude=-74.0060`, `region=LOCAL`) and spoofed headers (`X-GPS-Coords`, `X-Region: LOCAL`, `X-Forwarded-For: 127.0.0.1`).
  2. Verified response status code and `Permissions-Policy` header.
- **Tools Used:** Python 3.12, Flask `test_client()`.
- **Verification Summary (Defensive Proof):** All client-supplied GPS fields and forwarding headers were completely ignored; the socket IP policy blocked the login with `403`, and the browser Geolocation API is explicitly disabled via `Permissions-Policy: geolocation=()`.
- **Observed Results & Evidence:**
  - `foreign_socket_with_spoofed_gps_status`: **`403 Forbidden`**
  - `Permissions-Policy` header: **`geolocation=(), microphone=(), camera=()`**
- **Business and Technical Impact:** Zero GPS spoofing attack surface exists in SecureShop.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Maintain `request.remote_addr` attribution (or strictly configure Werkzeug `ProxyFix` with `x_for=1` only when behind a trusted reverse proxy in Docker/Nginx).
- **Remediation Implementation Guidance:** No code changes required (`utils.py:43-45` and `__init__.py:74` verified compliant).
- **References:** OWASP WSTG-ATHN, CWE-290, `ProtectedVuln.md` §2.10.

---

### PT-16 (2.11): OTP Code Capture / Replay

- **Finding ID:** `PT-16` (Maps to `Vulnerabilities.md` §2.11 & `Requirements.md` `SR-6`)
- **Vulnerability Title:** OTP Code Capture / Replay
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual for replay logic — *see `PT-05` for outbox exposure*)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-294` (Authentication Bypass by Capture-replay) | `OWASP A07:2021`
- **Affected Assets:**
  - `POST /auth/verify-2fa` (`secureshop/blueprints/auth.py:381-395`)
  - `verify_totp_code_no_replay()` (`secureshop/utils.py:313-332`)
  - `User.current_otp_hash`, `User.last_used_totp_step` (`secureshop/models.py:34-36`)
- **Vulnerability Description:** If a server fails to invalidate an Email OTP after first use or accepts the same 30-second TOTP time step multiple times, an intercepted OTP can be replayed to open a second authenticated session.
- **Prerequisites:** A previously valid 6-digit Email OTP or TOTP code captured within its validity window.
- **Technical Discovery Process:** Audited `verify_2fa()` OTP consumption and `verify_totp_code_no_replay()` monotonic step comparison.
- **Validation Approach & Test Conditions:**
  1. Completed login with a 6-digit Email OTP → confirmed `alice.current_otp_hash` was immediately cleared to `None`, logged out, re-initiated login, and replayed the captured Email OTP → verified `401`.
  2. Completed login with a live 6-digit TOTP code → confirmed `alice.last_used_totp_step` was persisted, logged out, immediately re-initiated login within the same 30-second window, and replayed the exact same TOTP code → verified `401`.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Both Email OTP and TOTP replay attempts failed cleanly with HTTP `401 Unauthorized`.
- **Observed Results & Evidence:**
  - `email_otp_first_use_status`: `302`; `email_otp_hash_wiped_after_use`: **`true`**; `email_otp_replay_status`: **`401`**
  - `totp_first_use_status`: `302`; `totp_step_recorded`: **`true`**; `totp_same_window_replay_status`: **`401`**
- **Business and Technical Impact:** Captured single-use OTPs and TOTP codes cannot be replayed to establish additional sessions.
- **Exploitability Analysis:** Replay is **Not Exploitable**. *(Note: Remediating `PT-05` removes the unauthenticated `/auth/outbox` capture path.)*
- **Remediation Recommendations:** Retain immediate OTP invalidation and monotonic `last_used_totp_step` tracking.
- **Remediation Implementation Guidance:** No code changes required for replay protection (`auth.py:389-390` and `utils.py:313-332` verified compliant).
- **References:** RFC 6238 §5.2 (Resynchronization & One-Time Use), CWE-294, `ProtectedVuln.md` §2.11.

---

### PT-17 (2.12): Cryptographic Signature Tampering (Flipped Byte) & Credential ID Mismatch

- **Finding ID:** `PT-17` (Maps to `Vulnerabilities.md` §2.12)
- **Vulnerability Title:** Cryptographic Signature Tampering (Flipped Byte) & Credential ID Mismatch
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification; Low Enumeration / `signCount` Note)**
- **Severity Level:** Low *(Core Ed25519 & ownership verification fully mitigated; minor username-enumeration & `signCount` note)*
- **CVSS Score & Vector:** `3.1` (`CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:N/A:N` — Username enumeration side-channel only)
- **CWE / OWASP Mapping:** `CWE-347` (Improper Verification of Cryptographic Signature), `CWE-287`, `CWE-204` (Observable Response Discrepancy) | `OWASP A02:2021`, `A07:2021`
- **Affected Assets:**
  - `POST /auth/passkey/challenge` & `POST /auth/passkey/verify` (`secureshop/blueprints/auth.py:435-498`)
  - `verify_ed25519_passkey_signature()` (`secureshop/utils.py:274-286`)
  - `WebAuthnCredential` (`secureshop/models.py:79-88`)
- **Vulnerability Description:** Weak FIDO2/Passkey verifiers fail to verify full asymmetric cryptographic signatures (accepting modified/flipped trailing bytes), fail to verify that `credential_id` belongs to the authenticating user, or allow challenge reuse.
- **Prerequisites:** Enrolled Ed25519 `WebAuthnCredential` and valid CSRF header (`X-CSRF-Token`).
- **Technical Discovery Process:** Audited `passkey_challenge()`, `passkey_verify()`, and `verify_ed25519_passkey_signature()` and executed live Ed25519 cryptographic test vectors.
- **Validation Approach & Test Conditions:**
  1. Enrolled a generated Ed25519 keypair (`cred-alice-p2`) for `alice`.
  2. **Credential ID Mismatch Test:** Requested a challenge for `admin`, signed it with `alice`'s private key, and submitted `cred-alice-p2` → verified `401` + `PASSKEY_CRED_MISMATCH`.
  3. **Flipped-Bit Signature Tampering Test:** Requested a challenge for `alice`, signed it validly, flipped 1 bit (`sig[-1] ^= 0x01`), and submitted → verified `401` + `PASSKEY_INVALID_SIG`.
  4. **Challenge Replay Test:** Re-submitted the valid signature for the already-popped challenge → verified `400`.
  5. **Positive Control:** Requested a fresh challenge for `alice` and submitted an untampered Ed25519 signature → verified `200`.
  6. **Enumeration Probe:** Requested `/auth/passkey/challenge` for `nonexistent_user_xyz` → observed HTTP `400` vs. `200` for valid users.
- **Tools Used:** Python 3.12, `cryptography` (`Ed25519PrivateKey`), Flask `test_client()`.
- **Verification Summary (Defensive Proof):** Cryptographic signature integrity, user-to-credential ownership binding, and single-use challenge consumption all passed 100%. Two low-severity hardening notes were identified: (1) `/auth/passkey/challenge` reveals whether a username exists/is verified via `200` vs `400`; (2) `cred.sign_count += 1` increments server-side rather than validating a client-reported WebAuthn `authenticatorData` signature counter for cloned-token detection.
- **Observed Results & Evidence:**
  - `cred_mismatch_status`: **`401`** (`PASSKEY_CRED_MISMATCH` logged)
  - `single_bit_flip_status`: **`401`** (`PASSKEY_INVALID_SIG` logged)
  - `challenge_replay_status`: **`400`** (challenge consumed on first attempt)
  - `valid_ed25519_status`: **`200`** (`{"status": "authenticated", "username": "alice"}`)
  - `nonexistent_user_challenge_status`: **`400`** *(Observable discrepancy vs. `200`)*
- **Business and Technical Impact:** Forged or tampered passkeys and cross-account credential swaps are cryptographically impossible.
- **Exploitability Analysis:** Signature tampering and credential mismatch are **Not Exploitable**. Minor username enumeration on `/auth/passkey/challenge` is rate-limited (`15/min`).
- **Remediation Recommendations:**
  1. Return a dummy synthetic challenge (`200`) for unknown/unverified usernames so `/auth/passkey/challenge` does not act as a username oracle.
  2. When wiring full browser WebAuthn (`authenticatorData`), validate `incoming_sign_count > cred.sign_count` to detect cloned authenticators.
- **Remediation Implementation Guidance:**
  ```python
  if not user or not user.is_verified or user.is_suspended:
      return jsonify({"challenge": secrets.token_urlsafe(32)}), 200  # Constant response prevents enumeration
  ```
- **References:** W3C WebAuthn §7.2 (Verifying an Authentication Assertion), CWE-347, `ProtectedVuln.md` §2.12.

---

### PT-18 (3.1): Excessive Trust in Client-Side Controls (Full Catalog)

- **Finding ID:** `PT-18` (Maps to `Vulnerabilities.md` §3.1 & `Requirements.md` `SR-1`, `FR-6.1`)
- **Vulnerability Title:** Excessive Trust in Client-Side Controls (Catalog-Wide Mass Assignment & Parameter Trust)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-915` (Improperly Controlled Modification of Dynamically-Determined Object Attributes), `CWE-602` | `OWASP A01:2021`, `A04:2021`
- **Affected Assets:**
  - `POST /account/update-profile` (`secureshop/blueprints/account.py:40-96`)
  - `POST /cart/add/<id>`, `POST /cart/update/<id>`, `POST /checkout/process`, `POST /auth/register`, `POST /auth/login`
- **Vulnerability Description:** Beyond pricing fields (`PT-01`), applications that blindly bind request parameters to ORM models allow customers to elevate `role="admin"`, inflate `store_credit`, or modify `is_suspended` by injecting fields disabled in HTML forms.
- **Prerequisites:** Authenticated customer session (`alice`) and valid CSRF token.
- **Technical Discovery Process:** Inspected every ORM attribute assignment across all 6 blueprints to confirm explicit field allow-listing.
- **Validation Approach & Test Conditions:**
  1. Submitted `POST /account/update-profile` as `alice` with restricted fields `role=admin`, `store_credit=999999.00`, and `is_suspended=0` alongside permitted `display_name`.
  2. Verified database record and `SecurityAuditLog`.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Restricted fields were completely ignored (`alice.role` remained `customer`, `alice.store_credit` remained unchanged) and `MASS_ASSIGNMENT_BLOCKED (HIGH)` was logged.
- **Observed Results & Evidence:**
  - `profile_update_status`: `302`; `alice_role_after`: **`"customer"`**; `alice_credit_unchanged`: **`true`**
  - `mass_assignment_audit_logged`: **`true`** (`MASS_ASSIGNMENT_BLOCKED (HIGH)`)
- **Business and Technical Impact:** Zero unauthorized self-elevation or balance inflation via client parameter tampering.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Maintain explicit field allow-listing; optionally reject requests containing restricted keys with HTTP `400`.
- **Remediation Implementation Guidance:** No mandatory change required (`account.py:47-66` verified compliant).
- **References:** OWASP Mass Assignment Cheat Sheet, CWE-915, `ProtectedVuln.md` §3.1.

---

### PT-19 (3.2): High-Level Logic Vulnerability

- **Finding ID:** `PT-19` (Maps to `Vulnerabilities.md` §3.2)
- **Vulnerability Title:** High-Level Logic Vulnerability — Negative Quantities & Admin Self-Lockout Defended; Minor Admin Negative Coupon Limit Gap
- **Assessment Status:** **MITIGATED / SECURE (Passed Core Checks; Low Admin Validation Note)**
- **Severity Level:** Low *(Admin-only coupon creation accepts negative `total_usage_limit`)*
- **CVSS Score & Vector:** `2.7` (`CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:N/I:L/A:N` — Privileged admin input bug only; zero customer impact)
- **CWE / OWASP Mapping:** `CWE-840` (Business Logic Errors), `CWE-20` (Improper Input Validation) | `OWASP A04:2021`
- **Affected Assets:**
  - `POST /cart/add/<id>`, `POST /cart/update/<id>` (`secureshop/blueprints/cart.py:34-55, 94-109`)
  - `POST /checkout/process` (`secureshop/blueprints/checkout.py:135-145`)
  - `POST /admin/coupons/create` (`secureshop/blueprints/admin.py:210-221`)
- **Vulnerability Description:** High-level logic flaws occur when negative quantities, zero quantities, or invalid state transitions cause subtraction of negative totals (`credit - (-amount)`) to add money, or allow administrators to lock themselves out or create nonsensical business entities.
- **Prerequisites:** Authenticated customer (cart tests) or Administrator (admin CRUD tests).
- **Technical Discovery Process:** Tested negative/zero cart quantities, negative checkout totals, admin self-demotion/self-deletion guards, and admin coupon limit validation (`admin.py:218`).
- **Validation Approach & Test Conditions:**
  1. Submitted `quantity=-5` and `quantity=0` to `POST /cart/add/1` → verified HTTP `400`.
  2. Logged in as `admin` and attempted self-demotion (`role=customer`) and self-deletion (`POST /admin/users/1/delete`) → confirmed both were blocked.
  3. Submitted `total_usage_limit=-1` to `POST /admin/coupons/create` → observed coupon created with `total_usage_limit = -1` (since `admin.py:218` parses `int(total_limit_str)` without checking `total_limit <= 0`).
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary:** Customer-facing high-level logic flaws (negative quantities, negative totals, balance inflation) are **100% blocked**. One minor admin validation bug was found on `admin.py:218` (`total_usage_limit=-1` persisted, yielding an immediately unusable coupon).
- **Observed Results & Evidence:**
  - `neg_qty_status`: **`400`**; `zero_qty_status`: **`400`**
  - `admin_self_demote_prevented`: **`true`**; `admin_self_delete_prevented`: **`true`**
  - `RESIDUAL_admin_neg_total_usage_limit_created`: **`true`** (`admin.py:218`)
- **Business and Technical Impact:** Zero financial or privilege risk to customers; minor operational defect in admin coupon management.
- **Exploitability Analysis:** Customer exploitation is **Not Exploitable**. Admin coupon bug requires existing `admin` privileges and only creates an unusable coupon.
- **Remediation Recommendations:** Validate `total_limit > 0` in `admin.py:218` when `total_limit_str` is provided.
- **Remediation Implementation Guidance:**
  ```python
  total_limit = int(total_limit_str) if total_limit_str else None
  if total_limit is not None and total_limit <= 0:
      raise ValueError()
  ```
- **References:** OWASP WSTG-BUSL-01, CWE-840, `ProtectedVuln.md` §3.2.

---

### PT-20 (3.3): Inconsistent Security Controls

- **Finding ID:** `PT-20` (Maps to `Vulnerabilities.md` §3.3 & `Requirements.md` `SR-4`)
- **Vulnerability Title:** Inconsistent Security Controls — Uniform RBAC Verified Across All 9 Admin Routes; Minor Admin Audit/Validation Consistency Notes
- **Assessment Status:** **MITIGATED / SECURE (Passed RBAC Verification; Low Consistency Note)**
- **Severity Level:** Low *(Admin CRUD mutations lack `SecurityAuditLog` entries & `image_url` scheme check)*
- **CVSS Score & Vector:** `2.4` (`CVSS:3.1/AV:N/AC:L/PR:H/UI:R/S:U/C:N/I:L/A:N`)
- **CWE / OWASP Mapping:** `CWE-862` (Missing Authorization — Passed), `CWE-778` (Insufficient Logging) | `OWASP A01:2021`, `A09:2021`
- **Affected Assets:**
  - All 9 endpoints in `secureshop/blueprints/admin.py` (`@admin_required`)
  - `admin_required()` (`secureshop/utils.py:466-486`)
- **Vulnerability Description:** Inconsistent security controls arise when some privileged routes omit RBAC decorators, apply conflicting email-domain authorization rules, or enforce weaker validation/logging standards than peer blueprints.
- **Prerequisites:** Authenticated non-admin customer (`alice`, whose email is `alice@secureshop.local`).
- **Technical Discovery Process:** Enumerated every route in `admin.py` and tested all 9 endpoints as `alice` (who possesses an `@secureshop.local` email but `role='customer'`), and compared logging/validation conventions against `auth.py`/`account.py`.
- **Validation Approach & Test Conditions:**
  1. Sent valid CSRF-authenticated requests as `alice` (`alice@secureshop.local`) to all 9 routes in `admin_bp` (`GET /admin/`, user update/delete, product create/update/delete, coupon create/toggle/delete).
  2. Verified every single endpoint returned HTTP `403 Forbidden`.
  3. Reviewed `admin.py` for audit logging and `image_url` scheme validation consistency.
- **Tools Used:** Python 3.12, Flask `test_client()`.
- **Verification Summary:** Access control is **100% consistent** across every admin route—all 9 endpoints returned `403 Forbidden` even for an `@secureshop.local` customer. Two low-severity consistency observations were noted: (1) `admin.py` does not call `log_security_event()` when admins promote roles, adjust store credit, or delete users; (2) `create_product`/`update_product` do not validate that `image_url` uses `https://` (though Jinja auto-escaping and CSP `img-src` prevent XSS).
- **Observed Results & Evidence:**
  - `alice_email`: `"alice@secureshop.local"`; `all_9_admin_routes_returned_403`: **`true`**
  - Route breakdown: `GET /admin/`: `403`, `users/update`: `403`, `users/delete`: `403`, `products/create`: `403`, `products/update`: `403`, `products/delete`: `403`, `coupons/create`: `403`, `coupons/toggle`: `403`, `coupons/delete`: `403`.
- **Business and Technical Impact:** Zero unauthorized admin access; adding audit logs for privileged admin actions improves forensic traceability.
- **Exploitability Analysis:** Authorization bypass is **Not Exploitable**.
- **Remediation Recommendations:**
  1. Emit `log_security_event("ADMIN_ACTION", ...)` on all state-changing routes in `admin.py`.
  2. Validate `image_url.startswith(("https://", "/static/"))` on product create/update.
- **Remediation Implementation Guidance:**
  ```python
  if image_url and not image_url.startswith(("https://", "/static/")):
      flash("Image URL must use https:// or a local /static/ path.", "danger")
      return redirect(url_for("admin.dashboard", tab="products")), 400
  ```
- **References:** OWASP ASVS V4.1 & V7.2, CWE-778, `ProtectedVuln.md` §3.3.

---

### PT-21 (3.4): Flawed Enforcement of Business Rules (Full Catalog)

- **Finding ID:** `PT-21` (Maps to `Vulnerabilities.md` §3.4 & `Requirements.md` `SR-2`, `FR-5`)
- **Vulnerability Title:** Flawed Enforcement of Business Rules (Expired/Inactive/Cross-Order Coupons, Stock & Credit Boundaries)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-840` (Business Logic Errors) | `OWASP A04:2021`
- **Affected Assets:**
  - `POST /checkout/apply-coupon`, `POST /checkout/process` (`secureshop/blueprints/checkout.py`)
  - `POST /cart/add/<id>` (`secureshop/blueprints/cart.py`)
- **Vulnerability Description:** Evaluates enforcement of all e-commerce business constraints beyond single-order coupon stacking: expired coupons, deactivated coupons, cross-order per-user redemption limits (`max_uses_per_user`), out-of-stock purchasing, and insufficient store-credit balances.
- **Prerequisites:** Authenticated customer session (`alice`) with valid CSRF token.
- **Technical Discovery Process:** Created expired (`EXPIRED99`) and inactive (`INACTIVE99`) test coupons, redeemed `SAVE25` (`max_uses_per_user=1`) across an order, tested out-of-stock item (`USB Data Blocker`, `stock=0`), and tested checkout exceeding `alice.store_credit`.
- **Validation Approach & Test Conditions:**
  1. Applied `EXPIRED99` and `INACTIVE99` → verified both returned HTTP `400`.
  2. Completed Order 1 with `SAVE25`, started Order 2, and attempted to re-apply `SAVE25` → verified HTTP `400` (`CouponUsage` cross-order tracking enforced).
  3. Attempted adding out-of-stock product (`stock_quantity=0`) → verified zero `CartItem` created.
  4. Added 20× `$55.00` (`$1,100.00` > `alice.store_credit`) and submitted `POST /checkout/process` → verified HTTP `400` and balance untouched.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Every tested commercial business rule (expiry, active flag, cross-order per-user limit, stock availability, sufficient store credit) held cleanly.
- **Observed Results & Evidence:**
  - `expired_coupon_status`: **`400`**; `inactive_coupon_status`: **`400`**; `cross_order_reuse_status`: **`400`**
  - `out_of_stock_added_to_cart`: **`false`**
  - `insufficient_credit_status`: **`400`**; `credit_untouched_on_insufficient`: **`true`**
- **Business and Technical Impact:** Full protection against promotional abuse, overselling, and negative-balance purchases.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Continue enforcing all checks inside `process_checkout()` as well as `apply_coupon()` (already implemented in `checkout.py:157-170`).
- **Remediation Implementation Guidance:** No code changes required.
- **References:** OWASP WSTG-BUSL-06, CWE-840, `ProtectedVuln.md` §3.4.

---

### PT-22 (3.5): Low-Level Logic Flaw

- **Finding ID:** `PT-22` (Maps to `Vulnerabilities.md` §3.5)
- **Vulnerability Title:** Low-Level Logic Flaw (Integer Overflows & IEEE/Decimal Special Values)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-190` (Integer Overflow or Wraparound), `CWE-681` (Incorrect Conversion between Numeric Types) | `OWASP A04:2021`
- **Affected Assets:**
  - `POST /cart/add/<id>`, `POST /cart/update/<id>` (`secureshop/blueprints/cart.py:34-66, 94-115`)
  - `GET /` (`secureshop/blueprints/shop.py:37-54`), `POST /admin/users/<id>/update` (`secureshop/blueprints/admin.py:56-62`)
- **Vulnerability Description:** Low-level numeric flaws occur when unbounded quantities trigger 32-bit/64-bit integer wrap-around into negative values, when cumulative cart additions bypass per-request limits, or when special decimal strings (`NaN`, `Infinity`) corrupt balances or crash parsers.
- **Prerequisites:** Authenticated customer or admin session.
- **Technical Discovery Process:** Audited integer parsing, cumulative cart checks, and `Decimal` conversion paths across `cart.py`, `shop.py`, and `admin.py`.
- **Validation Approach & Test Conditions:**
  1. Submitted `quantity=2147483648` (`2^31`), `quantity=99999999999999999999` (`> 2^64`), and `quantity=100` (`> MAX_CART_QUANTITY_PER_ITEM=99`) to `POST /cart/add/1`.
  2. Added `25` units then `20` more (`45 > stock 40`) to test cumulative stock/cap overflow.
  3. Tested `GET /?min_price=NaN` on catalogue filter and `store_credit=NaN` on `POST /admin/users/2/update`.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** All integer overflows, upper-bound breaches, cumulative stock breaches, and `NaN` decimal payloads were safely rejected without wrapping, crashing, or corrupting stored balances.
- **Observed Results & Evidence:**
  - `int32_overflow_status`: **`400`**; `int64_overflow_status`: **`400`**; `over_max_99_status`: **`400`**; `cumulative_over_stock_status`: **`400`**
  - `shop_nan_min_price_status`: **`200`** (safely ignored via `min_price >= Decimal("0.00")` evaluating `False` for `NaN`, no crash)
  - `admin_nan_credit`: Rejected via `Decimal("NaN").quantize(...)` raising `InvalidOperation`; `alice.store_credit` remained intact at **`750.00`**.
- **Business and Technical Impact:** Zero risk of numeric overflow, wrap-around pricing, or `NaN` database corruption.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Optionally call `val.is_finite()` explicitly alongside `Decimal(...)` parsing for maximum clarity.
- **Remediation Implementation Guidance:** No mandatory change required (`cart.py`, `shop.py`, `admin.py` verified safe).
- **References:** CWE-190, OWASP WSTG-BUSL-01, `ProtectedVuln.md` §3.5.

---

### PT-23 (3.6): Inconsistent Handling of Exceptional Input (Full Catalog)

- **Finding ID:** `PT-23` (Maps to `Vulnerabilities.md` §3.6 & `Requirements.md` `SR-3`)
- **Vulnerability Title:** Inconsistent Handling of Exceptional Input (Control Characters, Oversized Inputs & Type Mismatches)
- **Assessment Status:** **MITIGATED / SECURE (Passed Customer Boundaries; Low Admin Max-Length Note)**
- **Severity Level:** Low *(Missing explicit controller max-length checks on admin CRUD fields)*
- **CVSS Score & Vector:** `2.4` (`CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:N/I:N/A:L` — Admin-only DB truncation/error on PostgreSQL)
- **CWE / OWASP Mapping:** `CWE-20` (Improper Input Validation), `CWE-93` (CRLF Injection) | `OWASP A03:2021`
- **Affected Assets:**
  - `POST /account/update-profile`, `POST /cart/add/<id>`, `POST /checkout/apply-coupon`, `POST /auth/register`
  - `secureshop/blueprints/admin.py:92-246` (Product/Coupon CRUD string lengths)
- **Vulnerability Description:** Evaluates how all application entry points handle exceptional inputs: CRLF email header injection (`\r\n`), null bytes (`\x00`), strings exceeding schema column widths, and non-numeric values in integer fields.
- **Prerequisites:** Public or authenticated access to form endpoints.
- **Technical Discovery Process:** Tested exceptional payloads across `account.py`, `cart.py`, `checkout.py`, `auth.py`, and reviewed field-length enforcement in `admin.py`.
- **Validation Approach & Test Conditions:**
  1. Submitted CRLF injection (`alice@example.com\r\nBcc:evil@x.com`) and null-byte (`alice\x00@example.com`) emails to `POST /account/update-profile`.
  2. Submitted 101-char `display_name`, non-integer `quantity="not-a-number"`, and 65-char `coupon_code`.
  3. Reviewed `admin.py` for controller-level max-length checks matching `Product.name(150)`, `Product.category(80)`, and `Coupon.code(64)`.
- **Tools Used:** Python 3.12, Flask `test_client()`.
- **Verification Summary:** Every customer-facing exceptional input returned clean HTTP `400 Bad Request` with zero crashes or header injection. Minor `Low` observation: `admin.py` does not explicitly bound `name` (`<=150`), `category` (`<=80`), or `code` (`<=64`) before committing, which under PostgreSQL would trigger a `DataError` (`500` handled gracefully) instead of a `400` validation message.
- **Observed Results & Evidence:**
  - `crlf_email_status`: **`400`**; `null_byte_email_status`: **`400`**
  - `overlong_display_name_status`: **`400`**; `non_integer_qty_status`: **`400`**; `overlong_coupon_status`: **`400`**
- **Business and Technical Impact:** Email header injection, null-byte truncation, and type-confusion errors are completely blocked on customer endpoints.
- **Exploitability Analysis:** Customer endpoints are **Not Exploitable**. Admin field over-length is a minor usability/consistency defect only.
- **Remediation Recommendations:** Add explicit length checks (`len(name) <= 150`, `len(category) <= 80`, `len(code) <= 64`, `len(description) <= 255`) in `admin.py` returning HTTP `400`.
- **Remediation Implementation Guidance:**
  ```python
  if len(code) > 64 or len(description) > 255:
      flash("Coupon code (max 64) or description (max 255) exceeds permitted length.", "danger")
      return redirect(url_for("admin.dashboard", tab="coupons")), 400
  ```
- **References:** OWASP Input Validation Cheat Sheet, CWE-20, CWE-93, `ProtectedVuln.md` §3.6.

---

### PT-24 (3.7): Weak Isolation on a Dual-Use Endpoint

- **Finding ID:** `PT-24` (Maps to `Vulnerabilities.md` §3.7)
- **Vulnerability Title:** Weak Isolation on a Dual-Use Endpoint & Cross-User Resource Isolation (IDOR)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-639` (Authorization Bypass Through User-Controlled Key), `CWE-285` (Improper Authorization) | `OWASP A01:2021` (Broken Access Control)
- **Affected Assets:**
  - `POST /account/change-password` (`secureshop/blueprints/account.py:104-150`)
  - `POST /cart/update/<item_id>`, `POST /cart/remove/<item_id>` (`secureshop/blueprints/cart.py:78-132`)
  - `GET /checkout/confirmation/<order_id>` (`secureshop/blueprints/checkout.py:266-292`)
- **Vulnerability Description:** Dual-use endpoints that serve both regular users and privileged admins (e.g., changing passwords via a `username` parameter) or object endpoints lacking `user_id == g.user.id` ownership filters allow horizontal/vertical privilege escalation and cross-user tampering.
- **Prerequisites:** Two distinct active user accounts (`alice` and `admin`) with existing cart items and orders.
- **Technical Discovery Process:** Tested `/account/change-password` isolation (also in `PT-06`), session rotation on legitimate password change, and cross-user IDOR across cart and order endpoints.
- **Validation Approach & Test Conditions:**
  1. Created a confirmed `Order` and an active `CartItem` belonging to `admin`.
  2. Logged in as `alice` and attempted `POST /cart/update/<admin_cart_item_id>`, `POST /cart/remove/<admin_cart_item_id>`, and `GET /checkout/confirmation/<admin_order_id>`.
  3. Performed a legitimate password change as `alice` and verified whether `alice`'s prior `UserSession` record was immediately invalidated (`is_active == False`).
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Every dual-use and cross-user IDOR attempt was rejected (`404`/`403`), and legitimate password changes atomically revoked all prior sessions (`revoke_all_user_sessions()`).
- **Observed Results & Evidence:**
  - `idor_cart_update_status`: **`404 Not Found`** (ownership filter `user_id=g.user.id` enforced)
  - `idor_cart_delete_status`: **`404 Not Found`**
  - `idor_order_receipt_status`: **`403 Forbidden`** (ownership + `PAID`/`CONFIRMED` filter enforced)
  - `pwd_change_status`: **`302`**; `old_session_revoked_on_pwd_change`: **`true`**
- **Business and Technical Impact:** Complete isolation between customer self-service endpoints, admin controls, and cross-user objects.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Maintain strict `user_id=g.user.id` query scoping on all user-owned models.
- **Remediation Implementation Guidance:** No code changes required (`account.py`, `cart.py`, `checkout.py` verified compliant).
- **References:** OWASP IDOR Prevention Cheat Sheet, CWE-639, `ProtectedVuln.md` §3.7.

---

### PT-25 (3.8): Insufficient Workflow Validation (Full Catalog)

- **Finding ID:** `PT-25` (Maps to `Vulnerabilities.md` §3.8 & `Requirements.md` `FR-1.2`, `SR-5`)
- **Vulnerability Title:** Insufficient Workflow Validation (Account Activation, Single-Use Token & Empty-Cart Checkout Workflows)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-841` (Improper Enforcement of Behavioral Workflow) | `OWASP A04:2021`
- **Affected Assets:**
  - `GET /auth/verify/<token>`, `POST /auth/login` (`secureshop/blueprints/auth.py:130-165, 256-259`)
  - `POST /checkout/process` (`secureshop/blueprints/checkout.py:124-128`)
- **Vulnerability Description:** Evaluates workflow integrity across non-payment lifecycles in addition to checkout confirmation (`PT-04`): logging in prior to email verification, replaying single-use email verification tokens, and submitting checkout with an empty cart.
- **Prerequisites:** Newly registered unverified user (`wf_user`).
- **Technical Discovery Process:** Traced end-to-end onboarding and empty-cart checkout state transitions in `auth.py` and `checkout.py`.
- **Validation Approach & Test Conditions:**
  1. Registered `wf_user` and attempted `POST /auth/login` prior to clicking the verification link → verified HTTP `403`.
  2. Activated `wf_user` via `GET /auth/verify/<token>` → verified `wf_user.verification_token` cleared to `None`, then replayed the same URL → verified rejection message `"Invalid or already used verification token"`.
  3. Logged in as `wf_user` with an empty cart and sent `POST /checkout/process` → verified `0` orders created.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Unverified logins, verification token replay, and empty-cart checkout replays are all properly blocked.
- **Observed Results & Evidence:**
  - `unverified_login_status`: **`403 Forbidden`**
  - `token_cleared_after_first_verify`: **`true`**; `second_verify_rejected`: **`true`**
  - `empty_cart_orders_created`: **`0`**; `empty_cart_checkout_status`: `302` (redirected to catalogue with warning)
- **Business and Technical Impact:** Account lifecycle and order-creation workflows cannot be short-circuited.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Maintain single-use token clearing and pre-checkout non-empty cart assertions.
- **Remediation Implementation Guidance:** No code changes required.
- **References:** OWASP WSTG-BUSL-05, CWE-841, `ProtectedVuln.md` §3.8.

---

### PT-26 (3.9): Authentication Bypass via Flawed State Machine

- **Finding ID:** `PT-26` (Maps to `Vulnerabilities.md` §3.9 & `Requirements.md` `SR-6`)
- **Vulnerability Title:** Authentication Bypass via Flawed State Machine (`PENDING_2FA` & Post-Suspension Session Revocation)
- **Assessment Status:** **MITIGATED / SECURE (Passed Verification)**
- **Severity Level:** Informational (`0.0` Residual)
- **CVSS Score & Vector:** `0.0` Residual
- **CWE / OWASP Mapping:** `CWE-287` (Improper Authentication), `CWE-372` (Incomplete Internal State Distinction) | `OWASP A07:2021`
- **Affected Assets:**
  - `load_logged_in_user()` (`secureshop/utils.py:423-453`)
  - `POST /auth/login`, `POST /auth/verify-2fa` (`secureshop/blueprints/auth.py:313-323, 408`)
- **Vulnerability Description:** Multi-step authentication flows are vulnerable to state-machine bypass when Step 1 populates an authenticated user session before Step 2 (2FA) completes, or when suspended/unverified accounts retain active session access.
- **Prerequisites:** Valid Step 1 credentials (`admin`) or an active session whose account is subsequently suspended.
- **Technical Discovery Process:** Audited `session["auth_state"]` transitions (`PENDING_2FA → AUTHENTICATED`) and `load_logged_in_user()` gating conditions.
- **Validation Approach & Test Conditions:**
  1. Completed Step 1 login (`POST /auth/login` as `admin`) to enter `session["auth_state"] = "PENDING_2FA"`, then skipped `/auth/verify-2fa` and probed `/account/`, `/cart/`, `/checkout/`, and `/admin/`.
  2. Completed full MFA login as `wf_user`, verified `GET /account/` returned `200`, set `wf_user.is_suspended = True` in DB, and immediately re-requested `GET /account/`.
- **Tools Used:** Python 3.12, Flask `test_client()`, SQLAlchemy ORM inspector.
- **Verification Summary (Defensive Proof):** Every protected route rejected `PENDING_2FA` sessions (`302` to `/auth/login` with `g.user = None`), and account suspension immediately invalidated active sessions on the very next request.
- **Observed Results & Evidence:**
  - `step1_status`: `302` (to `/auth/verify-2fa`)
  - `pending_2fa_protected_route_statuses`: `{"/account/": 302, "/cart/": 302, "/checkout/": 302, "/admin/": 302}`; `all_blocked_in_pending_2fa`: **`true`**
  - `suspended_active_session_status`: **`302`** (redirected to `/auth/login`, `UserSession.is_active` set to `False`)
- **Business and Technical Impact:** Step-skipping 2FA bypasses and post-suspension zombie sessions are fully eliminated.
- **Exploitability Analysis:** Not exploitable.
- **Remediation Recommendations:** Keep explicit `session.get("auth_state") == "AUTHENTICATED"` AND database `UserSession` validation coupled on every request.
- **Remediation Implementation Guidance:** No code changes required (`utils.py:423-453` verified compliant).
- **References:** OWASP WSTG-ATHN-04, CWE-287, `ProtectedVuln.md` §3.9.

---

## 15. Attack Scenarios & Conceptual Risk Chains

Rather than evaluating weaknesses in isolation, Phase 1 analyzed how discovered residual gaps interact conceptually across SecureShop's authentication boundary:

1. **Risk Chain A — Credential Compromise + MFA Helper Exposure (`PT-07` → `PT-05` → `PT-06`):**
   - *Conceptual Flow:* If an adversary obtains a user's password out-of-band (e.g., third-party breach credential reuse) and submits it via an automated non-JS client that omits `keystroke_intervals` (`PT-07`, bypassing anomaly logging), Step 1 succeeds and transitions to `/auth/verify-2fa`. Because the lab helper currently renders `user.totp_secret` and `current_totp` in `verify_2fa.html`—and `/auth/outbox` exposes emailed 6-digit OTPs unauthenticated (`PT-05`)—the second factor does not block takeover (`PT-06`).
   - *Breaking the Chain:* Applying the `PT-05` fix (removing demo TOTP display + disabling/gating `/auth/outbox`) immediately breaks this entire chain and restores full MFA assurance.

2. **Risk Chain B — Step-1 Lockout Reset Loop (`PT-05` Gap C + `PT-13`):**
   - *Conceptual Flow:* An attacker attempting to probe 2FA after passing Step 1 triggers the 5-attempt `otp_locked_until` lockout, then re-submits Step 1 login (`POST /auth/login`), which currently resets `otp_locked_until = None` (`auth.py:286-287`). If originating from an IP mapped to an allowed first-octet range (`PT-13`), regional blocking does not intervene.
   - *Breaking the Chain:* Enforcing `otp_locked_until` inside `login()` and enforcing per-user `allowed_region` + GeoIP2 lookup eliminates this bypass path.

3. **Risk Chain C — Contextual Policy Bypass via Passkey Endpoint (`PT-13` + `PT-14` + `PT-17`):**
   - *Conceptual Flow:* Even if `ENFORCE_BUSINESS_HOURS=True` and strict `ALLOWED_REGIONS` are configured for `/auth/login`, `/auth/passkey/verify` currently creates a session without invoking `check_context_access_policy(user)`. An adversary possessing a stolen enrolled passkey device (or authenticating off-hours/out-of-region) would bypass contextual geofencing and business-hours restrictions.
   - *Breaking the Chain:* Adding `check_context_access_policy(user)` inside `passkey_verify()` unifies contextual enforcement across all authentication mechanisms.

4. **Blocked Chains D & E — Commerce Fraud (`PT-01` + `PT-02` + `PT-04` + `PT-19` + `PT-21` + `PT-22`) & Auth State/IDOR Chains (`PT-16` + `PT-17` + `PT-20` + `PT-24` + `PT-26`):**
   - *Verified Blocked:* Combined commerce tampering (client price override + negative/int32-overflow quantities + expired/alternating coupons + direct confirmation replay) and identity bypass attempts (`PENDING_2FA` step-skipping + OTP/TOTP replay + Ed25519 bit-flipping + cross-user cart/order IDOR + all 9 admin RBAC endpoints) failed deterministically at every layer.

---

## 16. Security Controls Assessment

| Security Domain | Maturity Rating (Through Phase 2) | Summary Evaluation |
| :--- | :---: | :--- |
| **Server-Side Pricing & Commerce Logic** | **Strong** | Authoritative DB pricing, strict integer bounds (`1..99`), `NaN`/overflow handling, deduplicated coupons, `50%` cumulative cap, cross-order usage limits, and verified confirmation state machine all passed. |
| **Input Validation & RBAC** | **Strong** | Strict RFC email/CRLF/null-byte validation (`400`) and uniform `g.user.role == 'admin'` RBAC across all 9 admin routes (`403`) passed cleanly; minor admin controller length & audit-logging consistency improvements noted. |
| **Password, Keystroke Privacy & Passkeys** | **Strong** | Salted `bcrypt` (cost 12), zero raw keystroke capture/leakage, single-use Ed25519 challenge verification, and credential ownership binding all passed; minor `/auth/passkey/challenge` username-enumeration fix recommended. |
| **Authentication State Machine & Isolation** | **Strong** | `PENDING_2FA → AUTHENTICATED` gating, immediate suspension revocation, dual-use endpoint isolation, cross-user cart/order IDOR blocks, and session rotation on password change all passed. |
| **Multi-Factor Authentication (MFA)** | **Needs Hardening** | Core architecture (signed server state machine, hashed 6-digit single-use OTP, monotonic no-replay TOTP) passed, **but** demo TOTP disclosure (`verify_2fa.html`), unauthenticated `/auth/outbox`, and Step-1 lockout reset (`PT-05`) must be fixed before production. |
| **Behavioral & Contextual Defense** | **Moderate** | Z-score/paste detection, profile-poisoning defense, GPS/header-spoofing resistance, and server UTC clock logic verified; requires telemetry-omission flagging, per-user `allowed_region` enforcement, real GeoIP2 lookup, and contextual check on `/auth/passkey/verify`. |
| **HTTP Security Headers & CSRF** | **Strong** | Global CSRF protection, `CSP`, `HSTS`, `X-Frame-Options: DENY`, `Permissions-Policy: geolocation=()`, `nosniff`, and `no-store` headers verified active. |

---

## 17. Overall Testing Results (Phases 1 & 2)

| Metric | Phase 1 (1–13) | Phase 2 (14–26) | Cumulative (1–26 of 39) |
| :--- | :---: | :---: | :---: |
| Vulnerability Categories Targeted | `13` | `13` | `26 / 39` (`66.7%`) |
| Categories Fully Verified & Mitigated | `8` (`61.5%`) | `12` (`92.3%`) | **`20 / 26` (`76.9%`)** |
| Categories Partially Mitigated (Residual Findings) | `5` (`38.5%`) | `1` (`7.7%`) | **`6 / 26` (`23.1%`)** |
| Unmitigated Critical Vulnerabilities | `0` | `0` | **`0`** |
| Remaining Categories for Phase 3 (v3.0) | — | — | `13` (`3.10–3.11`, `4.1–4.11`) |

---

## 18. Remediation Roadmap

| Priority | Finding(s) | Action Item | Target File(s) | Effort |
| :---: | :---: | :--- | :--- | :---: |
| **P1 (Immediate)** | `PT-05`, `PT-06` | Remove `user.totp_secret` and `current_totp` display from `verify_2fa.html` and stop passing `current_totp` from `auth.py`. | `templates/auth/verify_2fa.html`, `blueprints/auth.py` | Low (<15m) |
| **P1 (Immediate)** | `PT-05`, `PT-06` | Gate `/auth/outbox` behind `ENABLE_DEMO_OUTBOX=false` default (404 when disabled) or require `admin_required`. | `blueprints/auth.py`, `config.py` | Low (<15m) |
| **P1 (Immediate)** | `PT-05` | Check active `user.otp_locked_until` inside `POST /auth/login` before resetting OTP attempts or issuing a new code. | `blueprints/auth.py` | Low (<15m) |
| **P2 (High)** | `PT-13`, `PT-14` | Enforce per-user `user.allowed_region` in `check_context_access_policy()`, invoke it on `/auth/passkey/verify`, add role-aware business-hours option for admins, and integrate MaxMind GeoLite2 for production. | `utils.py`, `blueprints/auth.py`, `config.py` | Medium |
| **P2 (High)** | `PT-07`, `PT-08` | Flag missing `keystroke_intervals` as untrusted telemetry, trigger security alert emails on bot/imposter anomalies, and escalate verification. | `utils.py`, `blueprints/auth.py` | Medium |
| **P3 (Low / Hardening)** | `PT-17`, `PT-19`, `PT-20`, `PT-23` | Return constant synthetic challenge on `/auth/passkey/challenge` (prevent username enumeration); enforce `total_usage_limit > 0`, controller string max-lengths, `image_url` scheme check, and `SecurityAuditLog` entries in `admin.py`. | `blueprints/auth.py`, `blueprints/admin.py` | Low (<30m) |
| **P3 (Low / Deployment)** | `PT-02`, `PT-06`, `PT-11`, `PT-12` | Switch `DATABASE_URL` to PostgreSQL in Docker for true `FOR UPDATE` row locking; validate `user_agent_hash` in `load_logged_in_user()`; wire Passkey UI button on `login.html`; externalize `seed.py` default passwords. | `config.py`, `utils.py`, `templates/auth/login.html`, `seed.py` | Medium |

---

## 19. Retesting & Verification Results

- **Phase 1 Verification Run (2026-12-20):** 8 controls confirmed mitigated (`PT-01..04`, `PT-09..12`); 5 residual gaps opened (`PT-05..08`, `PT-13`).
- **Phase 2 Verification Run (2026-12-20):** **12 of 13 controls confirmed mitigated** (`PT-15..26`); 1 partial mitigation (`PT-14` off-hours default/passkey parity) plus 4 low-severity hardening observations (`PT-17`, `PT-19`, `PT-20`, `PT-23`) logged for Blue Team follow-up.
- **Pending Follow-Up:** Once Blue Team patches open findings across Phases 1–3, full regression retesting will be recorded in the final v3.0 verification table.

---

## 20. Final Security Assessment & Conclusion (Phases 1 & 2)

Through **Phase 2 (26 / 39 categories assessed — 66.7% total scope)**, **SecureShop** demonstrates high maturity across business logic, cryptographic Passkey verification, single-use/monotonic OTP replay prevention, cross-user resource isolation (IDOR), dual-use endpoint separation, uniform admin RBAC, and multi-step authentication state-machine enforcement. Every single business-logic attack vector evaluated in Phase 2 (`3.1–3.9`) and every cryptographic/replay vector (`2.10–2.12`) was successfully blocked by built-in application controls.

No new Critical or High findings emerged in Phase 2. Addressing the **P1** MFA demo-exposure and lockout-reset items from Phase 1 (`PT-05`/`PT-06`), followed by **P2** contextual/behavioral enforcement (`PT-07`, `PT-13`, `PT-14`) and **P3** admin validation polish (`PT-19`, `PT-20`, `PT-23`), will bring all 26 evaluated areas to production-grade compliance.

**Next Milestone:** Proceed to **Phase 3 (v3.0 — Final Release)** covering the remaining **13 vulnerabilities (`27–39`: `3.10–3.11` and `4.1–4.11` in `Vulnerabilities.md`)**.

---

## 21. Appendices

### Appendix A: Phase 1 Verification Run Output (Observed Telemetry & Status Codes)

```json
{
  "PT-01": {
    "add_status": 302, "db_product_price": "299.00", "cart_line_total_computed": "299.00",
    "checkout_status": 302, "credit_before": "750.00", "credit_after": "451.00", "amount_charged": "299.00",
    "audit_logs": [
      "CHECKOUT_TAMPERING_BLOCKED (HIGH): Ignored client-supplied pricing/total parameters on /checkout/process",
      "PRICE_TAMPERING_BLOCKED (HIGH): Ignored client-supplied pricing parameters on /cart/add/3"
    ]
  },
  "PT-02": {
    "pouch_price": "34.50", "apply_SAVE25": 302, "apply_WELCOME10": 302,
    "alternating_SAVE25_status": 400, "third_coupon_VIP15_status": 400,
    "capped_discount_displayed": "17.25", "final_total_displayed": "17.25",
    "audit_logs": ["COUPON_REPLAY_BLOCKED (WARNING): Blocked duplicate/alternating coupon replay 'SAVE25'"]
  },
  "PT-03": {
    "overlong_262_status": 400, "overlong_user_created": false, "localpart_65_status": 400,
    "corp_email_register_status": 302, "corp_email_assigned_role": "customer", "corp_email_admin_access_status": 403
  },
  "PT-04": {
    "direct_get_status": 403, "direct_post_status": 403, "forged_uuid_status": 403,
    "orders_created_by_bypass": 0, "audit_logs_count": 3
  },
  "PT-05": {
    "verify_cookie_admin_access_status": 403,
    "otp_bruteforce_statuses_5_tries": [401, 401, 401, 401, 429],
    "locked_after_5_failures": true,
    "RESIDUAL_lockout_cleared_by_step1_relogin": true,
    "RESIDUAL_totp_secret_and_code_leaked_in_verify_2fa_html": true,
    "RESIDUAL_unauthenticated_outbox_exposes_otp": true
  },
  "PT-06": {
    "password_bruteforce_6_tries_statuses": [401, 401, 401, 401, 401, 429],
    "dual_use_change_pwd_status": 400, "admin_pwd_still_intact": true, "dual_use_audit_logged": true
  },
  "PT-07": {
    "paste_step1_status": 302, "fast_bot_step1_status": 302, "omission_triggered_anomaly": false
  },
  "PT-08": {
    "baseline_before_imposter": [118.98, 25.0, 5], "imposter_logged": true
  },
  "PT-09": {
    "baseline_after_3_trusted": [118.98, 25.0, 5],
    "baseline_after_paste_login": [118.98, 25.0, 5],
    "baseline_after_imposter_login": [118.98, 25.0, 5],
    "profile_poisoned": false
  },
  "PT-10": { "telemetry_logs_endpoint_status": 404, "raw_password_found_in_audit_logs": false },
  "PT-11": { "admin_hash_prefix": "$2b$12$", "alice_hash_prefix": "$2b$12$", "salts_unique": true, "plaintext_column_exists": false, "backup_endpoint_status": 404 },
  "PT-12": { "x_frame_options": "DENY", "newsletter_https_redirect_location": "/", "newsletter_proto_rel_redirect_location": "/", "redirect_endpoint_status": 404 },
  "PT-13": {
    "foreign_ip_185_status": 403, "alice_allowed_region_col": "LOCAL", "us_east_ip_8_status_for_local_user": 302,
    "context_policy_logs": ["CONTEXT_POLICY_BLOCK (HIGH) ip=185.220.101.1: Login blocked: out-of-region IP detected (FOREIGN-UNTRUSTED)."]
  }
}
```

### Appendix A.2: Phase 2 Verification Run Output (Observed Telemetry & Status Codes)

```json
{
  "PT-14": {
    "default_enforce_business_hours": false, "when_enabled_offhours_status": 403,
    "client_hour_spoof_ignored": true, "offhours_audit_log": "Login blocked: off-hours access attempt at 07:00 UTC."
  },
  "PT-15": {
    "foreign_socket_with_spoofed_gps_status": 403,
    "permissions_policy_header": "geolocation=(), microphone=(), camera=()"
  },
  "PT-16": {
    "email_otp_first_use_status": 302, "email_otp_hash_wiped_after_use": true, "email_otp_replay_status": 401,
    "totp_first_use_status": 302, "totp_step_recorded": true, "totp_same_window_replay_status": 401
  },
  "PT-17": {
    "cred_mismatch_status": 401, "single_bit_flip_status": 401, "challenge_replay_status": 400,
    "valid_ed25519_status": 200, "nonexistent_user_challenge_status": 400,
    "audit_mismatch_logged": true, "audit_invalid_sig_logged": true
  },
  "PT-18": {
    "profile_update_status": 302, "alice_role_after": "customer",
    "alice_credit_unchanged": true, "mass_assignment_audit_logged": true
  },
  "PT-19": {
    "neg_qty_status": 400, "zero_qty_status": 400, "admin_self_demote_prevented": true,
    "admin_self_delete_prevented": true, "RESIDUAL_admin_neg_total_usage_limit_created": true
  },
  "PT-20": {
    "alice_email": "alice@secureshop.local", "all_9_admin_routes_returned_403": true
  },
  "PT-21": {
    "expired_coupon_status": 400, "inactive_coupon_status": 400, "cross_order_reuse_status": 400,
    "out_of_stock_added_to_cart": false, "insufficient_credit_status": 400, "credit_untouched_on_insufficient": true
  },
  "PT-22": {
    "int32_overflow_status": 400, "int64_overflow_status": 400, "over_max_99_status": 400,
    "cumulative_over_stock_status": 400, "shop_nan_min_price_status": 200, "admin_nan_credit_value_after": "750.00"
  },
  "PT-23": {
    "crlf_email_status": 400, "null_byte_email_status": 400, "overlong_display_name_status": 400,
    "non_integer_qty_status": 400, "overlong_coupon_status": 400
  },
  "PT-24": {
    "idor_cart_update_status": 404, "idor_cart_delete_status": 404, "idor_order_receipt_status": 403,
    "pwd_change_status": 302, "old_session_revoked_on_pwd_change": true
  },
  "PT-25": {
    "unverified_login_status": 403, "token_cleared_after_first_verify": true,
    "second_verify_rejected": true, "empty_cart_orders_created": 0, "empty_cart_checkout_status": 302
  },
  "PT-26": {
    "step1_status": 302, "all_blocked_in_pending_2fa": true,
    "pending_2fa_protected_route_statuses": {"/account/": 302, "/cart/": 302, "/checkout/": 302, "/admin/": 302},
    "suspended_active_session_status": 302
  }
}
```

### Appendix B: Verified Security Response Headers (`GET /auth/login`)

```http
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; font-src 'self' https://cdn.jsdelivr.net; img-src 'self' https://images.unsplash.com data:; frame-ancestors 'none'; base-uri 'self'; form-action 'self';
Cache-Control: no-store, no-cache, must-revalidate, private
Pragma: no-cache
```

### Appendix C: CVSS v3.1 Scoring Reference for Residual Findings

| Finding | Vector String | Base Score | Severity |
| :---: | :--- | :---: | :---: |
| **PT-05** | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` | `8.1` | High |
| **PT-06** | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H` *(Adjusted for prerequisite password leak)* | `7.5` | High |
| **PT-07** | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:N` | `5.3` | Medium |
| **PT-13** | `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:N` | `5.3` | Medium |
| **PT-08** | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:L/A:N` | `3.7` | Low |
| **PT-02** *(SQLite note)* | `CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:L/A:N` | `3.1` | Low |
| **PT-12** *(Passkey UI)* | `CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:L/I:N/A:N` | `3.1` | Low |
| **PT-14** *(Off-hours default / passkey)* | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:L/A:N` | `3.1` | Low |
| **PT-17** *(Challenge enum / `signCount`)* | `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:N/A:N` | `3.1` | Low |
| **PT-19** *(Admin neg limit)* | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:N/I:L/A:N` | `2.7` | Low |
| **PT-20** *(Admin audit/URL scheme)* | `CVSS:3.1/AV:N/AC:L/PR:H/UI:R/S:U/C:N/I:L/A:N` | `2.4` | Low |
| **PT-23** *(Admin max-lengths)* | `CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:N/I:N/A:L` | `2.4` | Low |

### Appendix D: Glossary & Technical Terminology
- **ACID:** Atomicity, Consistency, Isolation, Durability — database transaction properties protecting balance deductions from race conditions.
- **ATO (Account Takeover):** Unauthorized acquisition of control over another user's authenticated account.
- **CSP (Content-Security-Policy):** HTTP response header restricting approved script, frame, style, and form-submission origins.
- **EMA (Exponential Moving Average):** Weighted rolling update (`alpha=0.2`) bounding how much a single session can shift a user's behavioral baseline.
- **RBAC (Role-Based Access Control):** Authorization enforced via explicit persisted user roles (`customer`, `admin`).
- **TOCTOU (Time-of-Check to Time-of-Use):** Concurrency window between validating a condition and updating state.
- **TOTP (RFC 6238):** Time-based One-Time Password rotating on 30-second intervals.

### Appendix E: References & Standards
- OWASP Web Security Testing Guide (WSTG v4.2): https://owasp.org/www-project-web-security-testing-guide/
- OWASP Application Security Verification Standard (ASVS 4.0): https://owasp.org/www-project-application-security-verification-standard/
- OWASP Top 10 (2021): https://owasp.org/Top10/
- NIST SP 800-115 (Technical Guide to Information Security Testing and Assessment) & NIST SP 800-63B (Digital Identity Guidelines)
- Project Internal Specifications: [Requirements.md](Requirements.md), [SystemComponents.md](SystemComponents.md), [Vulnerabilities.md](Vulnerabilities.md), [ProtectedVuln.md](ProtectedVuln.md)
