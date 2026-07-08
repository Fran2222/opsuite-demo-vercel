# Opsuite Demo - Real Frontend Interactions Patch

This patch keeps the public-safe frontend-only architecture, but makes visible controls actually change the demo state.

## What works after applying

- CRM Add Sample Lead adds a new lead to the CRM table and pipeline.
- Generate Proposal changes a CRM lead stage to Proposal.
- Review Sample Request removes one approval and updates approval metrics.
- Simulate Stock In increases inventory quantity and updates movement logs.
- Receive Items increases inventory quantity.
- Create Sample PO adds a purchase order to transactions.
- Post Receipt adds a collection transaction and increases sales total.
- File Leave adds a new HR leave request to approvals.
- Dashboard KPIs now reflect sample state changes.
- Search results now reflect the current edited sample data.
- Recent Activity records each interaction.
- Reset Demo restores the default sample data.

Still safe for public sharing: no backend, no database, no secrets, no private data.
