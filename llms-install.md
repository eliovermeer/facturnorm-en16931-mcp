# Installing FacturNorm EN 16931 MCP Server (Cline / VS Code / Cursor / Claude)

FacturNorm provides **11 deterministic European EN 16931 e-invoice tools** (German XRechnung 3.0 / KoSIT, ZUGFeRD 2.5, French Factur-X 1.09 / XP Z12-012, Peppol BIS 3.0, and veraPDF PDF/A-3b) on EU-only servers (Belgium & Frankfurt) with zero invoice retention.

- **9 free no-auth tools**: `lookup_en16931_error`, `validate_einvoice_xml`, `validate_einvoice_pdf`, `check_invoice_draft`, `check_leitweg_id`, `check_siret_siren`, `check_eu_vat_id`, `check_sepa_iban`, `generate_xrechnung_skonto`.
- **2 authenticated tools** (`generate_einvoice`, `get_account_balance`): accept OAuth 2.1 or an optional Personal API Key (`FACTURNORM_API_KEY`, `fn_live_...` from `https://facturnorm.com/en/account`; new verified emails include 2 free trial exports).

## Option 1: Remote Streamable HTTP (Zero Local Install — Recommended)

Add to your Cline MCP settings (`cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "facturnorm": {
      "type": "streamableHttp",
      "url": "https://facturnorm.com/api/mcp"
    }
  }
}
```

Or connect cleanly to the **no-auth public validation endpoint** (`https://facturnorm.com/api/mcp/public`, exposes the 9 free tools with zero authentication needed).

## Option 2: Local Node.js stdio Bridge

Requires Node.js >= 18 and network access to `https://facturnorm.com/api/mcp`.

```json
{
  "mcpServers": {
    "facturnorm": {
      "command": "npx",
      "args": ["-y", "github:eliovermeer/facturnorm-en16931-mcp"],
      "env": {
        "FACTURNORM_API_KEY": ""
      }
    }
  }
}
```

Leave `FACTURNORM_API_KEY` empty to use all 9 free validation, draft pre-check, identifier verification, and error-lookup tools immediately. Set `FACTURNORM_API_KEY` when compiling 0-Error files via `generate_einvoice`.

## Quick Verification

After enabling `facturnorm`, ask Cline to call:
- `check_leitweg_id` with `{ "value": "04011000-1234512345-06" }` -> `{ "valid": true, "scheme": "DE-Leitweg-ID" }`
- `lookup_en16931_error` with `{ "code": "BR-DE-15", "locale": "en" }`

## Scope Notice

FacturNorm provides technical EN 16931 validation and compilation only. It is **not** a French accredited Plateforme Agréée (PA / PDP), **not** a Peppol Access Point, **not** a statutory GoBD or 10-year archive, and **not** tax or legal advice.
