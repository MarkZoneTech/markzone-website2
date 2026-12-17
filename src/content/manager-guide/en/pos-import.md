---
title: POS sales import
description: Copy your daily point-of-sale sales from Excel into MarkZone Manager, so each ticket becomes a sales invoice and a receipt into your cash or bank account.
section: sales
order: 9
updated: 2026-12-16
---

If you sell through a point-of-sale (POS) system, you can bring its sales into MarkZone Manager. Each ticket becomes a sales invoice, stock items leave your stock at their cost, and the money goes into the cash or bank account you choose.

## Before you start

- You need permission to create sales invoices and receipts.
- Your items must exist in MarkZone Manager, with the same code or name as in the POS.
- Export the sales from your POS to Excel, one row for each item sold.

## The columns

The first row must be the column names:

| Column | What to put |
|---|---|
| date | The sale date as YYYY-MM-DD, for example 2026-12-16 |
| ticket | The ticket or receipt number from the POS |
| item | The item's code or name |
| qty | The quantity sold |
| price | The price of one unit |
| description | Optional |

## Import the sales

1. In the side menu, open **Sales**, then **POS sales import**.
2. Choose the **Customer for POS sales**, for example a "Cash customer".
3. Choose **Paid into**: the cash or bank account that received the money.
4. Tap **Paste POS sales**.
5. Copy the rows in Excel, with the header row, and paste them in the box.
6. Check the rows. Rows with a problem show under **Rows skipped** with the reason.
7. Tap **Import**.

## Common problems

| Message | What to do |
|---|---|
| item not found | Add the item, or fix its code or name in the sheet |
| date not YYYY-MM-DD | Change the date column to the YYYY-MM-DD format |
| price missing | Fill in the price on that row |

## Tips

- Import once a day, at the end of the day, so your stock and cash stay up to date.
- If card and cash sales go to different accounts, import them in two batches.
