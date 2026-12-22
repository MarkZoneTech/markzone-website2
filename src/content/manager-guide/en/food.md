---
title: Food, halal and controlled items
description: Mark items as food, halal or controlled in MarkZone Manager. The earliest expiry leaves first, halal is kept apart, and food labels print in Arabic and English.
section: inventory
order: 10
updated: 2026-12-22
---

This part is for businesses that keep food, medicine or other goods that must be tracked closely.

Switch it on in **Warehouse (WMS) → Settings → Food, medicine and controlled items**. It also turns on **Batches and expiry** and **Bin limits and storage temperature**, because it needs both.

## Mark the item

Open the item. Under **Warehouse details → Food, medicine and controlled**:

- **Food item**: the item needs a lot number and an expiry date every time it comes in.
- **Medicine**: the same, and you can keep its registration number and every pack you scan. See [Medicines and GS1 codes](/manager-guide/gs1).
- **Controlled item (kept apart)**: the same, plus its own bins, its own user right and a register.
- **Halal**: Halal, Not halal, or not set.

If the item already has stock without lot numbers, count that stock with its lots first. Otherwise it can't be sold.

## Goods coming in

Enter the lot number and expiry date when you receive or buy the goods. Manager doesn't save a purchase, receipt, return or stock adjustment of these items without them.

## Goods going out

You don't have to choose lots. The button on the line shows **Lots: earliest expiry first**, and Manager takes the lot that expires first when you save. Expired lots and lots on hold are skipped. To use another lot, tap the button and choose it.

If there isn't enough good stock, Manager says how many you can sell. A pick list shows **Take first** with the lots to take from the shelf.

Sales that come from a connected POS are never refused.

## Keep halal and controlled goods apart

1. On the Warehouse page, under **Storage types**, tap **New type**.
2. In **Kept for**, choose **Halal only**, **Not halal only** or **Controlled items only**.
3. Tick the bins under the location, tap **Bin limits**, and give them this type.

Then:

- Halal and not halal goods never go in the same bin.
- A controlled item goes only in a bin for controlled items, and nothing else goes there.
- Nobody can overrule this, not even the owner. A stock count still records what is really there.

## Print a food label

1. In the item, fill in **Food label texts**: ingredients, storage conditions and how to use, in Arabic and English. Set the **Country of origin** too.
2. On the Items page tap **Print labels** and switch on **Food label**.
3. Tick the items, choose the lot and the number of labels, then tap **Next**.
4. Choose 100 × 100 mm, an 80 mm roll or another size, and print.

Manager lists what is still missing in orange, and warns you if the text doesn't fit. The label doesn't show net weight, production date or nutrition facts. Check with your municipality or authority what your product must show.

## Register of controlled items

Open **Inventory → Lots and stock age → Controlled items**. Choose the item and the dates. You see every movement with the document, customer or supplier, lot, quantity, balance and who saved it. **Download CSV** gives the same list for Excel.

## Who can do what

In **Settings → Users**, the action **Handle controlled items** decides who may receive, move and sell them. **As before** follows the user's right to make stock adjustments. Owners and admins can always do it.
