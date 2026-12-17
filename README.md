# FacturNorm EN 16931 MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-eliovermeer-facturnorm-en16931-mcp-f0dd47b9/badge.svg)](https://www.tensorblock.co/mcp/servers/github-eliovermeer-facturnorm-en16931-mcp-f0dd47b9)

[![EN 16931 Validated](https://facturnorm.com/api/badge?standard=en16931)](https://facturnorm.com/en/developers)
[![XRechnung 3.0](https://facturnorm.com/api/badge?standard=xrechnung)](https://facturnorm.com/de/validate)
[![Factur-X 1.09](https://facturnorm.com/api/badge?standard=facturx)](https://facturnorm.com/fr/validate)
[![Glama MCP Server](https://glama.ai/mcp/servers/eliovermeer/facturnorm-en16931-mcp/badge.svg)](https://glama.ai/mcp/servers/eliovermeer/facturnorm-en16931-mcp)

Model Context Protocol (MCP) server and zero-dependency Node.js stdio bridge for **European e-invoicing compliance (EN 16931, German XRechnung 3.0 / KoSIT, ZUGFeRD 2.5, French Factur-X 1.09 / XP Z12-012, and Peppol BIS Billing 3.0)**.

Operated by **FacturNorm** ([facturnorm.com](https://facturnorm.com), SINOEV LTD, EU-only servers with zero file retention).

## Try Online on Glama

Browse the full tool schemas, inspect the quality score, or test the server live in your browser via [MCP Inspector on Glama](https://glama.ai/mcp/servers/eliovermeer/facturnorm-en16931-mcp):

- [FacturNorm EN 16931 MCP Server on Glama](https://glama.ai/mcp/servers/eliovermeer/facturnorm-en16931-mcp)
- [FacturNorm Hosted MCP Connector on Glama](https://glama.ai/mcp/connectors/com.facturnorm/factur-norm-en-16931-mcp)

## Remote Streamable HTTP Endpoint (Zero Install)

Connect Claude Desktop, Cursor, Windsurf, VS Code, or Antigravity straight to the public remote MCP endpoint:

```json
{
  "mcpServers": {
    "facturnorm": {
      "type": "http",
      "url": "https://facturnorm.com/api/mcp"
    }
  }
}
```

- **Official MCP Registry ID**: `com.facturnorm/en16931-mcp`
- **MCP Discovery Manifest**: [https://facturnorm.com/.well-known/mcp.json](https://facturnorm.com/.well-known/mcp.json)
- **OpenAPI 3.1 Spec**: [https://facturnorm.com/openapi.json](https://facturnorm.com/openapi.json)
- **Postman v2.1 Collection**: [https://facturnorm.com/facturnorm.postman_collection.json](https://facturnorm.com/facturnorm.postman_collection.json)

## Install as an Agent Skill

Install the bundled [Agent Skill](./skills/en16931-einvoice/SKILL.md) in Claude Code, Cursor, Codex, Windsurf, or Antigravity:

```bash
npx skills add eliovermeer/facturnorm-en16931-mcp
```

## Local `stdio` Bridge Usage

Requires Node.js 18+ with zero third-party dependencies:

```bash
git clone https://github.com/eliovermeer/facturnorm-en16931-mcp.git
cd facturnorm-en16931-mcp
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node index.mjs
```

```json
{
  "mcpServers": {
    "facturnorm": {
      "command": "node",
      "args": ["/path/to/facturnorm-en16931-mcp/index.mjs"]
    }
  }
}
```

## Available MCP Tools (7 Deterministic Tools)

1. **`lookup_en16931_error`** — Look up any of 100 official XRechnung (`BR-DE`), EN 16931 core/VAT (`BR-CO`), French Factur-X (`BR-FR`), Peppol BIS 3.0, or veraPDF error codes with broken vs. valid XML snippets.
2. **`validate_einvoice_xml`** — Run real XSD + KoSIT / EN 16931 / XP Z12-012 / Peppol Schematron validation on raw CII/UBL XML on EU servers with zero retention (20 free checks/day/IP).
3. **`check_leitweg_id`** — Verify German `BT-10` Leitweg-ID format and ISO 7064 Mod-97 check digits.
4. **`check_siret_siren`** — Verify French 9-digit SIREN and 14-digit SIRET numbers via Luhn checksum.
5. **`check_eu_vat_id`** — Validate DE/FR/BE/NL/AT/IT/ES/PL VAT identifiers (`BT-31`/`BT-48`).
6. **`check_sepa_iban`** — Validate SEPA IBAN lengths and ISO 13616 Mod-97-10 check digits (`BT-84`).
7. **`generate_xrechnung_skonto`** — Format KoSIT `BR-DE-18` `#SKONTO#TAGE=...#PROZENT=...#` strings (`BT-20`).

## Scope & Legal Boundaries

FacturNorm performs technical EN 16931 norm validation and conversion only. It is **not** a French accredited Plateforme Agréée (PA/PDP), **not** a Peppol Access Point, **not** a statutory GoBD or 10-year archive, and does **not** provide tax, accounting, or legal advice.

## License

MIT License — FacturNorm ([facturnorm.com](https://facturnorm.com), SINOEV LTD).
