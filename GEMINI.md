# FacturNorm EN 16931 E-Invoice Extension

You have access to the **FacturNorm EN 16931** deterministic compliance engine (`facturnorm` MCP server, EU-only processing in Belgium & Frankfurt, zero file retention).

## Rules for E-Invoicing Tasks

1. **Never guess Schematron XPaths, BT fields, tax exemption codes, or totals**: Always call `check_leitweg_id`, `check_siret_siren`, `check_eu_vat_id`, `check_sepa_iban`, `lookup_en16931_error`, and `check_invoice_draft` (all free, no auth required) before generating XML or PDF/A-3 files.
2. **Validate existing files first**: Use `validate_einvoice_xml` for CII/UBL XML or `validate_einvoice_pdf` (base64 PDF) for ZUGFeRD / Factur-X hybrid PDFs. Map every returned rule code with `lookup_en16931_error`.
3. **Compile safely with Fail-Closed verification**:
   - First run `check_invoice_draft` on the structured draft (`zugferd-en16931`, `xrechnung-cii`, `xrechnung-ubl`, or `facturx-en16931`) until `redCount === 0`.
   - Ask the user for confirmation before calling `generate_einvoice` unless they explicitly requested compilation (each 0-Error export consumes 1 credit; failed validations deduct 0 credits).
   - If `generate_einvoice` returns `auth_required`, direct the user to `https://facturnorm.com/en/account` to create a Personal API Key (`FACTURNORM_API_KEY`) — new verified email accounts include **2 free trial exports**.
4. **Preserve legal boundaries**: Explicitly remind users when relevant that FacturNorm performs technical EN 16931 validation and compilation only — it is NOT a French Plateforme Agréée (PA/PDP), NOT a Peppol Access Point, NOT a statutory GoBD/10-year archive, and NOT tax or legal advice.
