---
name: en16931-einvoice
description: Validate, debug, and fix European EN 16931 e-invoices (German XRechnung 3.0 / KoSIT, ZUGFeRD 2.5, French Factur-X 1.09 / XP Z12-012, and Peppol BIS Billing 3.0) using FacturNorm's deterministic Remote MCP Server and REST API. Activate whenever generating, parsing, migrating, or troubleshooting EU B2B/B2G XML/PDF/A-3 invoices, Leitweg-IDs, SIREN/SIRET, EU VAT IDs, SEPA IBANs, or Schematron rejection codes (BR-DE-*, BR-CO-*, BR-FR-*, PEPPOL-EN16931-*, veraPDF).
---

# EN 16931 / XRechnung / Factur-X E-Invoicing Skill

Use FacturNorm's public **Remote MCP Server** or **Validation REST API** (EU-only servers, zero file retention) whenever working on European e-invoice compliance instead of guessing tax fields, XML XPaths, or Schematron rules.

## Endpoints

- **Remote MCP Server (Streamable HTTP JSON-RPC 2.0, Official Registry `com.facturnorm/en16931-mcp`)**: `https://facturnorm.com/api/mcp`
- **MCP Discovery Manifest**: `https://facturnorm.com/.well-known/mcp.json`
- **REST Validation Endpoint (`multipart/form-data`, 20 req/day/IP free)**: `https://facturnorm.com/api/validate`
- **OpenAPI 3.1 Spec**: `https://facturnorm.com/openapi.json`
- **100-Code Error Dictionary (`de` / `fr` / `en`)**: `https://facturnorm.com/en/errors`

## MCP Tools Available (`https://facturnorm.com/api/mcp`)

1. `lookup_en16931_error` (`{ code, locale? }`): Returns root causes, step-by-step fixes, broken vs. valid XML snippets, and guide URL for any of 100 official `BR-DE-*`, `BR-CO-*`, `BR-FR-*`, `PEPPOL-EN16931-*`, or `veraPDF` codes.
2. `validate_einvoice_xml` (`{ xml, mode?, locale? }`): Runs full deterministic XSD + KoSIT / EN 16931 / XP Z12-012 / Peppol Schematron validation on raw CII or UBL XML.
3. `check_leitweg_id` (`{ value }`): Verifies German B2G `BT-10` Leitweg-ID structure and ISO 7064 Mod-97 check digits.
4. `check_siret_siren` (`{ value }`): Verifies French 9-digit SIREN and 14-digit SIRET identifiers (`BT-30` / `BT-47`, scheme `0002` / `0009`) via INSEE Luhn checksum.
5. `check_eu_vat_id` (`{ value }`): Verifies EU VAT identifier syntax and country check digits (`BT-31` / `BT-48`).
6. `check_sepa_iban` (`{ value }`): Verifies SEPA IBAN lengths and ISO 13616 Mod-97-10 check digits (`BT-84` / `BR-DE-23`).
7. `generate_xrechnung_skonto` (`{ days, percent }`): Outputs KoSIT `BR-DE-18`-compliant `#SKONTO#TAGE=...#PROZENT=...#` strings for `BT-20`.

## Recommended Workflow

1. Check identifier inputs (`check_leitweg_id`, `check_siret_siren`, `check_eu_vat_id`, `check_sepa_iban`) before emitting invoice XML.
2. When building or editing an XRechnung 3.0 / ZUGFeRD / Factur-X / Peppol XML invoice, call `validate_einvoice_xml` (or `POST https://facturnorm.com/api/validate` for hybrid PDF/A-3 files).
3. For every returned rule ID (`BR-DE-15`, `BR-CO-15`, `BR-FR-10`, etc.), call `lookup_en16931_error` to get the exact valid XML structure.
4. Wire CI checks using [`eliovermeer/en16931-validate-action@v1`](https://github.com/eliovermeer/en16931-validate-action).

## Scope & Legal Boundaries

FacturNorm performs technical EN 16931 norm validation and conversion only:
- **Not** a French accredited Plateforme Agréée (PA / PDP) — does not transmit to PPF or perform e-reporting.
- **Not** a Peppol Access Point — outputs compliant files for your own delivery channel.
- **Not** a statutory GoBD or 10-year archive — zero retention, immediate post-processing deletion.
- **Not** tax, accounting, or legal advice.
