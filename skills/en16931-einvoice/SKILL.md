---
name: en16931-einvoice
description: Validate, debug, pre-check, and compile European EN 16931 e-invoices (German XRechnung 3.0 / KoSIT, ZUGFeRD 2.5, French Factur-X 1.09 / XP Z12-012, and Peppol BIS Billing 3.0) using FacturNorm's deterministic Remote MCP Server and REST API. Activate whenever creating, converting, parsing, migrating, or troubleshooting EU B2B/B2G XML/PDF/A-3 invoices, Leitweg-IDs, SIREN/SIRET, EU VAT IDs, SEPA IBANs, or Schematron rejection codes (BR-DE-*, BR-CO-*, BR-FR-*, PEPPOL-EN16931-*, veraPDF).
---

# EN 16931 / XRechnung / Factur-X E-Invoicing Skill

Use FacturNorm's **Remote MCP Server** or **JSON REST API** (EU-only servers in Belgium & Frankfurt, zero file retention) whenever working on European e-invoice compliance instead of guessing tax fields, arithmetic rounding, XML XPaths, or Schematron rules.

## Endpoints & Auth

- **Remote MCP Server (Streamable HTTP JSON-RPC 2.0, v2.0.0)**: `https://facturnorm.com/api/mcp`
- **Setup Hub (ChatGPT, Claude, Gemini, IDE)**: `https://facturnorm.com/en/connect`
- **OAuth 2.1 Discovery**: `https://facturnorm.com/.well-known/oauth-protected-resource`
- **JSON REST Endpoints (for Custom GPT / Gemini / curl)**: `https://facturnorm.com/openapi-gpt.json`
- **Classic Multipart Validation Endpoint**: `https://facturnorm.com/api/validate` (20 req/day/IP free)
- **Authentication**: 9 validation, pre-check, and lookup tools are **free with zero auth**. Authenticated `generate_einvoice` and `get_account_balance` accept OAuth 2.1 Bearer JWT or a Personal API Key (`Authorization: Bearer fn_live_...` or `FACTURNORM_API_KEY`). New verified email accounts receive **2 free trial exports**.

## Available MCP Tools (11 Deterministic Tools)

### 9 Free No-Auth Tools
1. `lookup_en16931_error` (`{ code, locale? }`): Root causes, fix steps, broken vs. valid XML snippets, and guide URL for 100 official `BR-DE-*`, `BR-CO-*`, `BR-FR-*`, `PEPPOL-EN16931-*`, and `veraPDF` codes.
2. `validate_einvoice_xml` (`{ xml, mode?, locale? }`): Full XSD + KoSIT / EN 16931 / XP Z12-012 / Peppol Schematron validation on CII or UBL XML.
3. `validate_einvoice_pdf` (`{ pdfBase64, fileName?, mode?, locale? }`): 3-layer validation on hybrid ZUGFeRD 2.5 or Factur-X 1.09 PDFs including `veraPDF` ISO 19005-3 PDF/A-3b.
4. `check_invoice_draft` (`{ invoice, target, locale? }`): Deterministic net/VAT/gross recalculation (`BR-CO-10/13/15`) plus DE/FR mandatory BT field flags before compilation.
5. `check_leitweg_id` (`{ value }`): German B2G `BT-10` Leitweg-ID format + ISO 7064 Mod-97 check digits.
6. `check_siret_siren` (`{ value }`): French 9-digit SIREN and 14-digit SIRET (`BT-30`/`BT-47`, scheme `0002`/`0009`) INSEE Luhn checksum.
7. `check_eu_vat_id` (`{ value }`): EU VAT ID syntax and check digits (`BT-31`/`BT-48`).
8. `check_sepa_iban` (`{ value }`): SEPA IBAN length and ISO 13616 Mod-97-10 check digits (`BT-84`).
9. `generate_xrechnung_skonto` (`{ days, percent }`): KoSIT `BR-DE-18` `#SKONTO#TAGE=...#PROZENT=...#` formatter for `BT-20`.

### 2 Authenticated Tools (2 Free Trial Exports Included)
10. `generate_einvoice` (`{ invoice, target, locale?, sourcePdfBase64?, dryRun? }`): Compiles a 0-Error Fail-Closed `zugferd-en16931`, `xrechnung-cii`, `xrechnung-ubl`, or `facturx-en16931` invoice + Compliance Certificate PDF, returning a 15-minute AES-256-GCM encrypted `downloadUrl` (plus inline `xmlContent` for XML targets). Deducts 1 credit ONLY after 0-Error validation passes (`dryRun: true` tests without deducting credits).
11. `get_account_balance` (`{ locale? }`): Returns remaining trial, non-expiring credit pack, and Pro monthly exports.

## Recommended Workflow

1. Check identifiers (`check_leitweg_id`, `check_siret_siren`, `check_eu_vat_id`, `check_sepa_iban`) and run `check_invoice_draft` until `redCount === 0`.
2. Call `generate_einvoice` (with `dryRun: true` first if testing) to compile the 0-Error file and retrieve `downloadUrl`.
3. For existing rejected invoices, run `validate_einvoice_xml` or `validate_einvoice_pdf` and call `lookup_en16931_error` for each rule ID.

## Scope & Legal Boundaries

FacturNorm performs technical EN 16931 norm validation and compilation only:
- **Not** a French accredited Plateforme Agréée (PA / PDP) — does not transmit to PPF or perform e-reporting.
- **Not** a Peppol Access Point — outputs compliant files for your own delivery channel.
- **Not** a statutory GoBD or 10-year archive — zero retention, immediate post-processing deletion (encrypted ephemeral exports expire within 15 minutes).
- **Not** tax, accounting, or legal advice.
