# Technical Security Assessment & Penetration Testing Results Report — SecureShop (Phase 1 / v1.0)

---

## 1. Cover Page

| Field | Details |
| :--- | :--- |
| **Report Title** | Technical Security Assessment & Penetration Testing Results Report — Phase 1 (Items 1–13 of 39) |
| **Target Application** | **SecureShop** — Modular Flask E-Commerce Web Application |
| **Organization / Course** | Department of Computer Engineering Technology, Elsewedy University of Technology – Polytechnic of Egypt (`CET431 – Software Security`, Fall 2026) |
| **Assessment Date** | December 20, 2026 |
| **Report Author** | SecureShop Security Assessment & Red/Blue Verification Team |
| **Document Version** | **v1.0 — Phase 1 Complete (13 / 39 Vulnerability Categories Assessed)** |
| **Classification** | **CONFIDENTIAL — Academic Laboratory Use Only** |

---

## 2. Document Control & Version History

| Version | Date | Author | Reviewer | Status | Summary of Changes |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1.0** | 2026-12-20 | Red/Blue Security Assessment Team | Course Instructor / Blue Team Lead | **Completed (Phase 1)** | Initial report structure (Sections 1–21); completed white-box code review and defensive control verification for **Phase 1: First 13 vulnerabilities** (`PT-01` through `PT-13`, corresponding to `1.1–1.5` and `2.1–2.8` in `Vulnerabilities.md`). |
| **2.0** | *Scheduled* | Red/Blue Security Assessment Team | Pending | Planned (Phase 2) | Upcoming assessment of vulnerabilities 14–26 (`2.9–2.12` and `3.1–3.9` in `Vulnerabilities.md`). |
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
12. [Vulnerability Summary (Phase 1: 13 / 39)](#12-vulnerability-summary-phase-1-13--39)
13. [Risk Assessment & Severity Classification](#13-risk-assessment--severity-classification)
14. [Detailed Vulnerability Findings (PT-01 to PT-13)](#14-detailed-vulnerability-findings-pt-01-to-pt-13)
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
15. [Attack Scenarios & Conceptual Risk Chains](#15-attack-scenarios--conceptual-risk-chains)
16. [Security Controls Assessment](#16-security-controls-assessment)
17. [Overall Testing Results (Phase 1)](#17-overall-testing-results-phase-1)
18. [Remediation Roadmap](#18-remediation-roadmap)
19. [Retesting & Verification Results](#19-retesting--verification-results)
20. [Final Security Assessment & Conclusion (Phase 1)](#20-final-security-assessment--conclusion-phase-1)
21. [Appendices](#21-appendices)

---

## 4. Executive Summary

This report documents **Phase 1 (v1.0)** of the technical security assessment and control verification conducted against the hardened **SecureShop** e-commerce platform (`d:\SoftwareSecurity`), evaluating the first **13 of 39** threat categories defined in [Vulnerabilities.md](Vulnerabilities.md) against the mitigations recorded in [ProtectedVuln.md](ProtectedVuln.md).

### Key Assessment Outcomes (Phase 1)
- **Total Categories Evaluated in Phase 1:** `13` (All 5 Practical Lab Exploits + First 8 Defensive Lab Threats & Attacks)
- **Fully Mitigated / Effective Controls:** **8 / 13** (`PT-01`, `PT-02`, `PT-03`, `PT-04`, `PT-09`, `PT-10`, `PT-11`, `PT-12`)
- **Partially Mitigated / Residual Weaknesses Identified:** **5 / 13** (`PT-05`, `PT-06`, `PT-07`, `PT-08`, `PT-13`)
- **Residual Risk Breakdown (from newly uncovered edge cases):**
  - **High:** `2` (`PT-05` MFA demo secret/outbox exposure & Step-1 lockout reset; `PT-06` cascading ATO risk if password is leaked)
  - **Medium:** `2` (`PT-07` detect-only posture & telemetry omission gap; `PT-13` per-user `allowed_region` not enforced & simulated first-octet GeoIP)
  - **Low:** `1` (`PT-08` imposter typing cold-start window & detect-only mode)
  - **Informational Observations on Passing Controls:** SQLite `with_for_update()` concurrency limitation (`PT-02`), default seed credentials in `seed.py` (`PT-11`), and Passkey UI button wiring (`PT-12`).

### Overall Phase 1 Security Posture
SecureShop's core business-logic, transactional integrity, password storage, input validation, and privacy-preserving telemetry controls are **architecturally sound and passed verification**. Pricing tampering, alternating coupon replay, email truncation privilege escalation, checkout payment bypass, behavioral profile poisoning, raw keystroke leakage, weak password hashing, and phishing redirect/framing vectors all failed against the hardened implementation.

However, deep white-box code auditing and dynamic test-client verification uncovered **critical production-readiness gaps left over from local laboratory convenience helpers**—most notably the unauthenticated `/auth/outbox` viewer exposing plaintext 2FA OTPs, the `/auth/verify-2fa` template printing `user.totp_secret` and live `current_totp` directly into the page HTML, and a logic flaw in `auth.py` where re-running Step 1 login clears an active `otp_locked_until` lockout timer. Remediating these five residual items prior to production deployment will elevate SecureShop's authentication and contextual defense posture to full enterprise parity.

---

## 5. Assessment Overview

- **Purpose:** Independently verify that every security control documented in [ProtectedVuln.md](ProtectedVuln.md) functions as intended in the live SecureShop codebase, identify any bypass conditions or residual weaknesses, and generate traceable audit evidence aligned with `CET431` project grading requirements.
- **Engagement Type:** White-Box / Gray-Box Security Assessment (full source code review combined with isolated dynamic verification using Flask's `test_client()` against an in-memory SQLite instance).
- **Phased Reporting Strategy:**
  - **Phase 1 (v1.0 — This Document):** Vulnerabilities `1–13` (`1.1–1.5`, `2.1–2.8`).
  - **Phase 2 (v2.0 — Upcoming):** Vulnerabilities `14–26` (`2.9–2.12`, `3.1–3.9`).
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

## 12. Vulnerability Summary (Phase 1: 13 / 39)

| ID | Ref | Vulnerability / Threat Category | Assessment Result | Residual Severity | Residual CVSS v3.1 |
| :---: | :---: | :--- | :---: | :---: | :---: |
| **PT-01** | 1.1 | Excessive Trust in Client-Side Controls (Price Tampering) | **Mitigated (Pass)** | Informational | `0.0` (Mitigated) |
| **PT-02** | 1.2 | Flawed Enforcement of Business Rules (Coupon Stacking / Alternating Codes) | **Mitigated (Pass)** | Low *(SQLite locking note)* | `3.1` *(Env-dependent)* |
| **PT-03** | 1.3 | Inconsistent Handling of Exceptional Input (Email Truncation & Admin Privilege Escalation) | **Mitigated (Pass)** | Informational | `0.0` (Mitigated) |
| **PT-04** | 1.4 | Insufficient Workflow Validation (Checkout/Payment Bypass via Request Replay) | **Mitigated (Pass)** | Informational | `0.0` (Mitigated) |
| **PT-05** | 1.5 | 2FA Broken Logic (`verify` Cookie Hijacking, OTP Brute-Force & **Residual Demo Exposure / Lockout Reset**) | **Partially Mitigated (Residual Gap)** | **High** | **`8.1`** |
| **PT-06** | 2.1 | Account Takeover (ATO) *(Core defenses pass; impacted by PT-05 MFA exposure)* | **Partially Mitigated (Residual Gap)** | **High** | **`7.5`** |
| **PT-07** | 2.2 | Automated Bot / Credential Pasting *(Detect-only mode & telemetry omission bypass)* | **Partially Mitigated (Residual Gap)** | **Medium** | **`5.3`** |
| **PT-08** | 2.3 | Imposter / Unfamiliar Manual Typing *(Detect-only mode & cold-start window)* | **Partially Mitigated (Residual Gap)** | **Low** | **`3.7`** |
| **PT-09** | 2.4 | Behavioral Profile Poisoning (Learning from Untrusted Logins) | **Mitigated (Pass)** | Informational | `0.0` (Mitigated) |
| **PT-10** | 2.5 | Sensitive Keystroke Data Exposure | **Mitigated (Pass)** | Informational | `0.0` (Mitigated) |
| **PT-11** | 2.6 | Plaintext / Weak Password Storage (Lab 4) | **Mitigated (Pass)** | Informational *(Seed defaults note)* | `0.0` (Mitigated) |
| **PT-12** | 2.7 | Password Phishing | **Mitigated (Pass)** | Low *(Passkey UI wiring note)* | `3.1` |
| **PT-13** | 2.8 | Remote / Out-of-Region Logins *(Per-user `allowed_region` ignored & heuristic GeoIP)* | **Partially Mitigated (Residual Gap)** | **Medium** | **`5.3`** |

**Phase 1 Totals:** `0 Critical` | `2 High` | `2 Medium` | `3 Low` *(incl. 2 env/enhancement notes)* | `6 Informational / Fully Mitigated`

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

## 14. Detailed Vulnerability Findings (PT-01 to PT-13)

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

## 15. Attack Scenarios & Conceptual Risk Chains

Rather than evaluating weaknesses in isolation, Phase 1 analyzed how discovered residual gaps interact conceptually across SecureShop's authentication boundary:

1. **Risk Chain A — Credential Compromise + MFA Helper Exposure (`PT-07` → `PT-05` → `PT-06`):**
   - *Conceptual Flow:* If an adversary obtains a user's password out-of-band (e.g., third-party breach credential reuse) and submits it via an automated non-JS client that omits `keystroke_intervals` (`PT-07`, bypassing anomaly logging), Step 1 succeeds and transitions to `/auth/verify-2fa`. Because the lab helper currently renders `user.totp_secret` and `current_totp` in `verify_2fa.html`—and `/auth/outbox` exposes emailed 6-digit OTPs unauthenticated (`PT-05`)—the second factor does not block takeover (`PT-06`).
   - *Breaking the Chain:* Applying the `PT-05` fix (removing demo TOTP display + disabling/gating `/auth/outbox`) immediately breaks this entire chain and restores full MFA assurance.

2. **Risk Chain B — Step-1 Lockout Reset Loop (`PT-05` Gap C + `PT-13`):**
   - *Conceptual Flow:* An attacker attempting to probe 2FA after passing Step 1 triggers the 5-attempt `otp_locked_until` lockout, then re-submits Step 1 login (`POST /auth/login`), which currently resets `otp_locked_until = None` (`auth.py:286-287`). If originating from an IP mapped to an allowed first-octet range (`PT-13`), regional blocking does not intervene.
   - *Breaking the Chain:* Enforcing `otp_locked_until` inside `login()` and enforcing per-user `allowed_region` + GeoIP2 lookup eliminates this bypass path.

3. **Blocked Chain C — Commerce Fraud Chain (`PT-01` + `PT-02` + `PT-04`):**
   - *Verified Blocked:* Attempting to combine price tampering, alternating coupon stacking, and direct confirmation replay failed at every single stage (`Product.price` enforced, `400` on replay/3rd coupon, `50%` cap enforced, `403` on direct confirmation).

---

## 16. Security Controls Assessment

| Security Domain | Maturity Rating (Phase 1) | Summary Evaluation |
| :--- | :---: | :--- |
| **Server-Side Pricing & Commerce Logic** | **Strong** | Authoritative DB pricing, strict coupon deduplication, `50%` cumulative cap, and verified confirmation state machine all passed. |
| **Input Validation & RBAC** | **Strong** | Strict RFC email validation (`<=254`, local `<=64`, `400` on reject) and explicit `g.user.role == 'admin'` RBAC (`403`) passed cleanly. |
| **Password & Keystroke Privacy** | **Strong** | Salted `bcrypt` (cost 12) verified; zero raw keystroke capture or leakage verified. |
| **Multi-Factor Authentication (MFA)** | **Needs Hardening** | Core architecture (signed server state machine, hashed 6-digit OTP, no-replay TOTP) is strong, **but** demo TOTP disclosure, unauthenticated `/auth/outbox`, and Step-1 lockout reset must be removed before deployment. |
| **Behavioral & Contextual Defense** | **Moderate** | Accurate Z-score/paste detection, profile-poisoning defense, and header-spoofing resistance verified; requires active enforcement on missing telemetry, per-user region enforcement, and real GeoIP2 integration. |
| **HTTP Security Headers & CSRF** | **Strong** | Global CSRF protection, `CSP`, `HSTS`, `X-Frame-Options: DENY`, `nosniff`, and `no-store` headers verified active. |

---

## 17. Overall Testing Results (Phase 1)

| Metric | Phase 1 Count | Full Project Scope (Phases 1–3) |
| :--- | :---: | :---: |
| Vulnerability Categories Targeted | `13` (`1.1–1.5`, `2.1–2.8`) | `39` (`1.1–4.11`) |
| Categories Fully Verified & Mitigated | `8` (`61.5%` of Phase 1) | *Pending Phases 2 & 3* |
| Categories Partially Mitigated (Residual Findings) | `5` (`38.5%` of Phase 1) | *Pending Phases 2 & 3* |
| Unmitigated Critical Vulnerabilities | `0` | *Pending Phases 2 & 3* |
| Areas Deferred to Upcoming Phases | `26` (`2.9–2.12`, `3.1–3.11`, `4.1–4.11`) | Scheduled for v2.0 (Phase 2) & v3.0 (Phase 3) |

---

## 18. Remediation Roadmap

| Priority | Finding(s) | Action Item | Target File(s) | Effort |
| :---: | :---: | :--- | :--- | :---: |
| **P1 (Immediate)** | `PT-05`, `PT-06` | Remove `user.totp_secret` and `current_totp` display from `verify_2fa.html` and stop passing `current_totp` from `auth.py`. | `templates/auth/verify_2fa.html`, `blueprints/auth.py` | Low (<15m) |
| **P1 (Immediate)** | `PT-05`, `PT-06` | Gate `/auth/outbox` behind `ENABLE_DEMO_OUTBOX=false` default (404 when disabled) or require `admin_required`. | `blueprints/auth.py`, `config.py` | Low (<15m) |
| **P1 (Immediate)** | `PT-05` | Check active `user.otp_locked_until` inside `POST /auth/login` before resetting OTP attempts or issuing a new code. | `blueprints/auth.py` | Low (<15m) |
| **P2 (High)** | `PT-13` | Enforce per-user `user.allowed_region` in `check_context_access_policy()`, invoke it on `/auth/passkey/verify`, and integrate MaxMind GeoLite2 for production. | `utils.py`, `blueprints/auth.py` | Medium |
| **P2 (High)** | `PT-07`, `PT-08` | Flag missing `keystroke_intervals` as untrusted telemetry, trigger security alert emails on bot/imposter anomalies, and escalate verification. | `utils.py`, `blueprints/auth.py` | Medium |
| **P3 (Medium)** | `PT-02`, `PT-06`, `PT-12` | Switch `DATABASE_URL` to PostgreSQL in Docker for true `FOR UPDATE` row locking; validate `user_agent_hash` in `load_logged_in_user()`; wire Passkey UI button on `login.html`; externalize `seed.py` default passwords. | `config.py`, `utils.py`, `templates/auth/login.html`, `seed.py` | Medium |

---

## 19. Retesting & Verification Results

- **Baseline Verification (Current Phase 1 Run — 2026-12-20):** All 13 Phase 1 items were freshly executed against the live codebase (`d:\SoftwareSecurity`) using an isolated in-memory test database.
- **8 Controls Confirmed Remediated (Re-Verified Passing):** `PT-01`, `PT-02` (business rules), `PT-03`, `PT-04`, `PT-09`, `PT-10`, `PT-11`, `PT-12`.
- **5 Residual Findings Open for Blue Team Remediation & Phase 2/3 Retest:** `PT-05` (Gaps A/B/C), `PT-06` (linked to PT-05 + session UA check), `PT-07` (telemetry omission/detect-only), `PT-08` (imposter alert/step-up), and `PT-13` (per-user region + GeoIP2). Once patched by the Blue Team, retest outcomes will be logged here in Version 2.0/3.0.

---

## 20. Final Security Assessment & Conclusion (Phase 1)

Phase 1 assessment of **SecureShop** demonstrates a strong defensive engineering foundation across e-commerce business logic, pricing integrity, coupon validation, checkout workflow enforcement, RFC input validation, bcrypt credential protection, and privacy-preserving keystroke telemetry. All **5 classic business-logic exploits** (`1.1–1.4` and the cookie/brute-force core of `1.5`) failed cleanly against the application's built-in server-side controls.

At the same time, this assessment delivered high-value Red Team / Blue Team insights by uncovering **5 concrete residual findings**—primarily lab-helper exposures (`verify_2fa.html` TOTP disclosure and unauthenticated `/auth/outbox`), a subtle 2FA lockout-reset edge case in `login()`, a behavioral telemetry omission gap, and an unused per-user region restriction column. Addressing the **P1** items in Section 18 before production deployment will close the only High-severity gaps found in Phase 1.

**Next Milestone:** Proceed to **Phase 2 (v2.0)** covering vulnerabilities **14–26** (`2.9–2.12` and `3.1–3.9` in `Vulnerabilities.md`).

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
