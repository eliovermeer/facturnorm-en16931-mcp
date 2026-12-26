# FacturNorm EN 16931 Engine for ChatGPT, Claude & Gemini

[![EN 16931 Validated](https://facturnorm.com/api/badge?standard=en16931)](https://facturnorm.com/en/connect)
[![XRechnung 3.0](https://facturnorm.com/api/badge?standard=xrechnung)](https://facturnorm.com/de/validate)
[![Factur-X 1.09](https://facturnorm.com/api/badge?standard=facturx)](https://facturnorm.com/fr/validate)
[![Glama MCP Server](https://glama.ai/mcp/servers/eliovermeer/facturnorm-en16931-mcp/badge.svg)](https://glama.ai/mcp/servers/eliovermeer/facturnorm-en16931-mcp)

Deterministic **EU EN 16931** validation, error lookup, and **0-Error Fail-Closed** compilation for **German XRechnung 3.0 / KoSIT, ZUGFeRD 2.5, French Factur-X 1.09 / XP Z12-012, and Peppol BIS Billing 3.0**—designed to attach directly to **ChatGPT, Claude, Gemini, Cursor, VS Code, and CI pipelines**.

Operated by **FacturNorm** ([facturnorm.com/en/connect](https://facturnorm.com/en/connect), SINOEV LTD, 100% EU processing in Belgium & Frankfurt, zero file retention).

## Connect Across AI Ecosystems

### 1. ChatGPT (Apps SDK / Custom MCP + Custom GPT Actions)
- **Remote MCP Server (OAuth 2.1 PKCE)**: `https://facturnorm.com/api/mcp`
- **Custom GPT OpenAPI 3.1 Spec**: `https://facturnorm.com/openapi-gpt.json`
- Free tools work without auth; `generate_einvoice` signs in via OAuth 2.1 (or Bearer `fn_live_...` API key from [facturnorm.com/en/account](https://facturnorm.com/en/account)) with **2 free trial exports** included on new verified accounts.

### 2. Claude (Claude.ai Connector, Claude Desktop & Claude Code Plugin)
- **Claude.ai / Desktop Custom Connector**: Add `https://facturnorm.com/api/mcp` (supports OAuth 2.1 PKCE + RFC 9728 / 8414 / 7591 discovery).
- **Claude Code Plugin Marketplace**:
  ```bash
  /plugin marketplace add eliovermeer/facturnorm-en16931-mcp
  /plugin install facturnorm-einvoice@facturnorm
  ```

### 3. Gemini (Gemini CLI Extension, Gem & Antigravity)
- **Gemini CLI Extension** (installs MCP bridge + `GEMINI.md` + `/einvoice:validate`, `/einvoice:generate`, `/einvoice:fix`):
  ```bash
  gemini extensions install https://github.com/eliovermeer/facturnorm-en16931-mcp
  ```
- **Agent Skill** (Antigravity, Codex, Claude Code, Cursor):
  ```bash
  npx skills add eliovermeer/facturnorm-en16931-mcp
  ```
- **Gemini Gem / Function Calling OpenAPI 3.1**: `https://facturnorm.com/openapi-gpt.json`

### 4. Cursor, Windsurf, VS Code & Local `stdio` Bridge
```json
{
  "mcpServers": {
    "facturnorm": {
      "type": "http",
      "url": "https://facturnorm.com/api/mcp",
      "headers": {
        "Authorization": "Bearer fn_live_YOUR_API_KEY"
      }
    }
  }
}
```

Or run the zero-dependency Node.js 18+ `stdio` bridge locally (optionally exporting `FACTURNORM_API_KEY`):
```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node index.mjs
```

## Available MCP Tools (11 Deterministic Tools)

### Free Without Authentication (9 Tools)
1. **`lookup_en16931_error`** — Look up any of 100 official `BR-DE`, `BR-CO`, `BR-FR`, Peppol BIS 3.0, or `veraPDF` codes with broken vs. valid XML.
2. **`validate_einvoice_xml`** — Run XSD + KoSIT / EN 16931 / XP Z12-012 / Peppol Schematron validation on raw CII/UBL XML (20/day free; 200/day authenticated).
3. **`validate_einvoice_pdf`** — Run 3-layer validation on base64 ZUGFeRD 2.5 or Factur-X 1.09 PDFs including `veraPDF` PDF/A-3b.
4. **`check_invoice_draft`** — Recalculate net/VAT/gross totals and verify DE/FR mandatory BT rules before compilation.
5. **`check_leitweg_id`** — Verify German `BT-10` Leitweg-ID format and ISO 7064 Mod-97 check digits.
6. **`check_siret_siren`** — Verify French 9-digit SIREN and 14-digit SIRET numbers via INSEE Luhn checksum.
7. **`check_eu_vat_id`** — Validate DE/FR/BE/NL/AT/IT/ES/PL VAT identifiers (`BT-31`/`BT-48`).
8. **`check_sepa_iban`** — Validate SEPA IBAN lengths and ISO 13616 Mod-97-10 check digits (`BT-84`).
9. **`generate_xrechnung_skonto`** — Format KoSIT `BR-DE-18` `#SKONTO#TAGE=...#PROZENT=...#` strings (`BT-20`).

### Authenticated Compilation & Balance (2 Tools — 2 Free Trial Exports Included)
10. **`generate_einvoice`** — Compile a 0-Error Fail-Closed `zugferd-en16931`, `xrechnung-cii`, `xrechnung-ubl`, or `facturx-en16931` invoice + Compliance Certificate PDF, returning a 15-minute encrypted download URL (and inline XML for XRechnung). 0 credits deducted if validation fails.
11. **`get_account_balance`** — View remaining trial, non-expiring credit pack, and Pro monthly exports.

## Scope & Legal Boundaries

FacturNorm performs technical EN 16931 norm validation and compilation only. It is **not** a French accredited Plateforme Agréée (PA/PDP), **not** a Peppol Access Point, **not** a statutory GoBD or 10-year archive, and does **not** provide tax, accounting, or legal advice.

## License

MIT License — FacturNorm ([facturnorm.com](https://facturnorm.com), SINOEV LTD).
