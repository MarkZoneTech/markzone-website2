---
title: Quality checks and goods on hold
description: Check goods when they arrive in MarkZone Manager, keep damaged or unchecked stock on hold so it cannot be sold, and record what was done about it.
section: inventory
order: 8
updated: 2026-12-23
---

The **Quality** page is for businesses that check goods before they sell them. Goods on hold stay in your stock at cost, but they can't be sold, delivered, transferred, used in production or picked.

Switch it on in **Warehouse (WMS) → Settings → Quality checks and holds**. You can switch it off again only when no check is open and nothing is on hold.

## Plans: what to check

Open the **Plans** tab and tap **New plan**.

1. Give it a name, in English and in Arabic if you like.
2. Choose what it is **For**: all stock items, one item group or one item. You can also limit it to one supplier or one location. A plan for one item comes before its group, and a group before all items.
3. Set the **Sample %** if you don't check every piece. Manager then tells the checker how many to look at.
4. Keep **Hold the goods until they pass** on if new goods must not be sold before the check.
5. Write the instructions, then add what to check:
   - **Pass or fail**, for example "Seal is not broken".
   - **Measure**, with a lowest and highest value, for example a temperature from 2 to 8 °C.
   - **Write an answer**.
   - **Photo**: the check can't be finished without one.

## Checks: when goods arrive

When goods that match a plan come into stock, with a purchase invoice or a receipt that adds stock, Manager makes the check by itself, one for each item and lot.

1. Open **Quality** (it is also in Warehouse mode on a phone) and tap the check.
2. Answer each line. A measure outside its limits turns red.
3. Add photos under **Attachments**.
4. Enter how many pieces failed, and choose to keep them as **On hold** or **Damaged**.
5. Tap the finish button. The good pieces can be sold at once, the failed ones stay on hold, and an alert opens.

Tap **Save, finish later** to stop half way. **Check goods in stock** starts a check on goods you already have. A person with the warehouse set-up right can **skip** a check, with a reason.

## On hold

The **On hold** tab lists goods that can't be sold now. Tap **Put goods on hold** to hold something yourself: the item, the location, the quantity and why.

Tap **Decide** to:

- **Release** the goods: they can be sold again. To send them back to the supplier, release them first, then make a debit note.
- Change between **On hold** and **Damaged**.
- **Move to quarantine**: a stock transfer to a quarantine location. If that move goes into or out of a VAT Designated Zone and the UAE pack is on, enter the customs declaration number too.
- **Write off**: a stock adjustment takes them out of stock at cost.

You can do this for part of the quantity.

## Quarantine locations

On the **Warehouse** page, switch on **Quarantine** for a location. Nothing can then be sold or delivered from it, whatever is in it. Transfers in and out still work. Your default location can't be a quarantine location.

## Alerts

A failed check opens an alert with the item, the supplier and what went wrong. Write the cause and what was done, then tap **Close the alert**. You can also make an alert yourself. Open checks and alerts show on the dashboard.

## In your stock report

**Stock on hand** shows a **Cannot be sold** column when something is on hold or in quarantine. The quantity and value on hand still include those goods, because you still own them.

## Good to know

- A sale from the shop till is never refused: it has already happened. If it sells goods on hold, the hold is made smaller.
- If a document is deleted and its goods leave the stock, its open check is cancelled and its hold is closed.
- Who can check and release goods: **Settings → Users → Warehouse → Quality**. "As before" follows the right to make stock adjustments.
