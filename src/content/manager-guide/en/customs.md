---
title: Customs and excise goods
description: Keep the customs declaration with each receipt and delivery in MarkZone Manager, get a warning before the goods must leave, and mark excise goods.
section: inventory
order: 12
updated: 2026-12-23
---

If you import, re-export or store goods with suspended duty, keep the customs details with the goods. Manager warns you before the date they must leave.

Switch it on in **Warehouse (WMS) → Settings → UAE pack**.

## Add the customs details to a receipt

1. Open the goods receipt. Save it first if it's new.
2. Under **Customs details**, choose the **Declaration type**: import, import for re-export, transit, temporary admission, ATA carnet or other.
3. Fill in the declaration number, the date it was cleared, the bill of lading or air waybill, and the container number.
4. Check **Must leave by**, then tap **Save customs details**.
5. Attach the declaration file under **Attachments**.

**Must leave by** shows for re-export, transit, temporary admission and ATA carnet. Manager fills in 180 days, or 30 days for transit. Customs sets the real limit and can extend it, so check your declaration and change the date if it differs.

## When the goods leave

1. Make and save the delivery note.
2. Under **Customs details**, choose the type (for example re-export) and add the declaration number.
3. Under **Goods with suspended duty in this delivery**, enter how many leave from each receipt. **Fill in, earliest date first** does it for you.
4. Tap **Save customs details**.

The time limit then counts only for what is still in your warehouse.

## See what must leave soon

Open **Inventory → Lots and stock age → Customs**. You see each receipt, how many days are left and what is still here. The warning starts 30 days before the date, or 10 days before for short periods. The dashboard shows it too.

If you paid the duty, or the goods left another way, tap **Duty paid or closed another way** and write the reason. You can open it again later.

At the top, choose **Suspended duty: finished** or **All declarations** to see the rest. **Download CSV** gives the list for Excel.

## Excise goods

1. Open the item. Under **Warehouse details**, switch on **Excise goods**.
2. On the Warehouse page, set the zone type of each location.

When these goods leave an excise designated zone, Manager shows a warning so you can check with your tax adviser first. It doesn't calculate or file Excise Tax.

The tab **Excise goods** in Lots and stock age shows how many you have in each location on any date.

## Good to know

Manager doesn't send anything to customs. It keeps your details and reminds you of the date.
