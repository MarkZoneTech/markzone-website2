---
title: Stock journal, Zoho Books, Xero and QuickBooks
description: Use MarkZone WMS with another accounting program. Send one stock journal a month to Zoho Books, Xero or QuickBooks Online, or download it as a file.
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

## Connect Xero

1. Under **Your program** choose **Xero**, press **Connect Xero**, sign in at Xero and allow the company. It must use the same currency as this business.
2. Choose one journal per month or per day, and the first day to send, as for Zoho Books.
3. Choose an account in Xero for each line. First add two accounts in Xero:
   - an asset account such as "Warehouse stock". Do not use the inventory account of items that Xero tracks itself.
   - an equity account such as "Opening stock", if you entered opening stock here. Xero's own Retained Earnings does not accept journals.
4. Switch on **Send the journals automatically**, or press **Send now**.

Bank accounts and Xero's own system accounts, such as Accounts Receivable, do not accept journals, so they are not in the list. In Xero you find our journals under manual journals. The narration starts with **MZ-**. If a journal is taken back, a draft shows as deleted and a posted one as voided.

## Connect QuickBooks Online

1. Under **Your program** choose **QuickBooks Online**, press the connect button, sign in at Intuit and choose the company. It must use the same currency as this business.
2. Choose one journal per month or per day, and the first day to send, as for Zoho Books.
3. Choose an account in QuickBooks for each line. For stock, first add an asset account such as "Warehouse stock". Do not use "Inventory Asset", which QuickBooks uses for its own items. For opening stock use "Opening Balance Equity".
4. Ask your accountant to look at the journals on this page first. Then switch on **Send the journals automatically**, or press **Send now**.

QuickBooks has no draft journals: each one counts in your accounts as soon as it arrives. You find it by its journal number, which starts with **MZ-**. If a journal is taken back, it is deleted there.

Bank, credit card, Accounts Receivable and Accounts Payable accounts are not in the list, and neither are accounts in another currency.

## Change the program

You can connect one program at a time. To change it, press **Disconnect**, then **Start again**.

## Work with your accountant

- Enter supplier bills for goods to the account you chose for **Goods received not invoiced**, not to purchases. The bill then clears what the receipt added.
- Keep stock tracking for items off inside your accounting program. If both programs count the stock, it is counted twice.
- Do not change these journals in the other program. Correct the stock movement here; the same journal is corrected the next time.

## Customers and suppliers

Switch on **Bring customers and suppliers** to read them once a day. New ones are added. For the ones you already have, only empty details are filled in. Xero marks a contact as customer or supplier after its first invoice or bill, so a new contact arrives after that. QuickBooks does not share tax numbers, so add the TRN here yourself.

## Another accounting program

Press **Download CSV**. The file has one row for each account and period: date, code, account, debit and credit. Only periods that have ended are in it.

## If something is not sent

The reason is written on the page and on the journal. The usual ones: an account is not chosen yet, the period is locked (or the books are closed) in the other program, or it asks you to connect again.

**Disconnect** stops the sending. Journals already sent stay there. Use **Start again** only to connect a different company or program.
