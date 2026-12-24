---
title: Stock journal and Zoho Books
description: Use MarkZone WMS with another accounting program. Send one stock journal a month to Zoho Books, or download it as a file.
section: inventory
order: 8
updated: 2026-12-24
---

Use this page when your stock is in MarkZone WMS and your accounts are in another program. Open **Settings → Accounting program**. Only owners and admins see it, and only in a business without MarkZone accounting.

## What the journal holds

All stock movements of a month (or a day) become one journal:

| Movement | Debit | Credit |
|---|---|---|
| Goods received | Stock | Goods received not invoiced |
| Goods delivered | Cost of goods sold | Stock |
| Opening stock | Stock | Retained earnings |

Under each journal you see the stock value on its last day. It is the same figure as in the stock report.

## Connect Zoho Books

1. Press **Connect Zoho Books**, sign in at Zoho and allow the access.
2. If you have more than one company there, choose the right one. It must use the same currency as this business.
3. Choose **one journal per month or per day**, and the first day to send. Zoho Books must already hold the stock value of the day before; the page shows it.
4. Choose an account in Zoho Books for each line. For stock, first add an asset account in Zoho Books, such as "Warehouse stock" (type Other Current Asset). Its own "Inventory Asset" account does not accept journals, so it is not in the list.
5. Switch on **Send the journals automatically**, or press **Send now**.

Journals arrive as drafts, so your accountant can look at them first. Switch on **Post the journals at once** if you do not need that step.

## Work with your accountant

- Enter supplier bills for goods to the account you chose for **Goods received not invoiced**, not to purchases. The bill then clears what the receipt added.
- Keep stock tracking for items off inside Zoho Books. If both programs count the stock, it is counted twice.
- Do not change these journals in Zoho Books. Correct the stock movement here; the same journal is corrected the next time.

## Customers and suppliers

Switch on **Bring customers and suppliers from Zoho Books** to read them once a day. New ones are added. For the ones you already have, only empty details are filled in.

## Another accounting program

Press **Download CSV**. The file has one row for each account and period: date, code, account, debit and credit. Only periods that have ended are in it.

## If something is not sent

The reason is written on the page and on the journal. The usual ones: an account is not chosen yet, the period is locked in Zoho Books, or Zoho asks you to connect again.

**Disconnect** stops the sending. Journals already in Zoho Books stay there. Use **Start again** only to connect a different company.
