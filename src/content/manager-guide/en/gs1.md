---
title: Medicines and GS1 codes
description: Scan the square GS1 code on a pack in MarkZone Manager to fill the item, lot, expiry date and serial number at once, and print your own GS1 DataMatrix labels.
section: inventory
order: 11
updated: 2026-12-22
---

Medicine boxes and many other goods carry a small square code, called GS1 DataMatrix. It holds the product number (GTIN), the lot, the expiry date and often a serial number. One scan fills them all.

Switch it on in **Warehouse (WMS) → Settings → Food, medicine and controlled items**.

## Get ready

1. Open the item and add its product number (GTIN) as a barcode.
2. Under **Warehouse details → Food, medicine and controlled**, switch on **Medicine**. The item then needs a lot number and an expiry date every time it comes in.
3. Fill in the **Registration number** if you have it.

## Set up the scanner

The scanner must send a separator between the lot and the serial number. In the scanner's manual, look for "GS1", "FNC1" or "GS" and switch it on. If it's off, Manager tells you when you scan. Check the lot number on the first box before you go on.

You can also scan with the phone camera.

## Scan the packs

Scan each pack when you receive, pick, transfer, take back or invoice goods.

- Each scan adds one, with its lot and expiry date.
- A pack scanned twice isn't counted twice.
- When you receive an expired lot, you get a warning. An expired pack can't leave.
- If you pick a lot while another one should leave first, Manager tells you.
- To start a line again, tap **Scan again**.
- The code of a carton or pallet doesn't work here. Scan the packs inside.

On a stock count, each scan adds one to the counted quantity.

## See where a pack went

Open **Inventory → Lots and stock age → Medicine packs**. Choose the item and the dates, or search for a serial number, lot or GTIN. You see each document, where the pack came from and where it went. **Download CSV** gives the same list for Excel.

## Add the GLN

A GLN is the 13-digit GS1 number of a company or place. It's optional. Add yours next to each location on the Warehouse page, and add it for a customer or supplier in their details. It then shows in the pack list.

## Print a square code

1. On the Items page tap **Print labels** and switch on **Square GS1 code (DataMatrix)**. You need **Batches and expiry** for this.
2. Tick the items, choose the lot and the number of labels, then tap **Next**.
3. Choose the label size and print.

The item needs a real product number (GTIN). Without one, the normal barcode is printed. The lot can have English letters, digits and signs, with no spaces, up to 20.

## Tatmeen

Manager doesn't send anything to Tatmeen. It keeps the pack details with your documents, and the CSV file is a plain list, not an official file. Check with the authority what your business must report.
