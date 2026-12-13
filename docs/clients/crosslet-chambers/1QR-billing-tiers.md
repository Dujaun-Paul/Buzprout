# 1QR, client billing tiers (Buzprout commercial terms)

**Canonical product:** A1V8 / NYAMM, `ventures/a1v8/PRODUCT_1QR.md`  
**Delivered to clients via:** Buzprout  
**Crosslet default:** **Starter** after Smart Handshake setup (≤5 links, **$0/mo**)

**One link** = one hub button (label + destination URL). Disabled links do not count.

| Feature | **Starter** | **Professional** | **Firm** |
|---------|-------------|------------------|----------|
| **Monthly (JMD)** | **$0** | **$5,000** | **$10,000** |
| **Hub profiles** | 1 | 1 | 3 |
| **Dynamic QR codes** | 1 | 1 | 3 |
| **Active links (max)** | **5** | **12** | **20 per hub** |
| **Analytics retention** | 30 days | 12 months | 12 months, combined view |
| **Analytics** | Scans, clicks, per link | + weekly, device summary | + CSV export, quarterly note |
| **Assisted link changes / year** | 2 | 4 | Unlimited minor |
| **Support** | Email, 5 business days | Email + WhatsApp, 48h | Priority, same business day (broken links) |

**One-time setup (any tier):** JMD **$8,000-$15,000**, hub, links to cap, print QR, card back with DocuTech, test scan.  
**Smart Handshake bundle uses:** **$12,000** mid-point + DocuTech $4,484.

---

## Implementation (NYAMM, when billing ships)

*Status: commercial caps honored on invoice; **not enforced in app** yet.*

Suggested engineering tasks (do not block George onboarding):

1. Add `plan` enum on `merchants`: `starter` | `professional` | `firm`.
2. Enforce `merchant_services` insert/update count against plan cap server-side (`replaceMerchantServices`, validation).
3. Gate analytics retention/export in merchant dashboard by plan.
4. Optional: Stripe or manual invoice flag synced to `plan`.

**Source:** `app/a1v8/lib/oneQr/server.ts`, `app/a1v8/lib/oneQr/validation.ts`, migration `20261212100000_1qr_core.sql`.