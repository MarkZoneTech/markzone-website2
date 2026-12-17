---
title: Bank reconciliation
description: Match your bank statement with MarkZone Manager by importing the bank file or pasting from Excel, create missing entries, and save the reconciliation.
section: banking
order: 8
updated: 2026-12-16
---

A bank reconciliation checks that the bank's statement and your books agree. Each line on the statement is matched with a receipt, payment or transfer in the app, and any line missing in the app is created from the statement.

## Bring in the statement

1. In the side menu, open **Banking**, then **Bank reconciliation**, and choose the **Account**.
2. Bring in the bank's lines in one of two ways:
   - **Import bank file**: an OFX / QFX or QIF file downloaded from your online banking.
   - **Paste bank statement**: copy the rows from the statement in Excel, with a header row: date, description, reference, and either amount (+ in / − out) or debit and credit. Choose the date format in **Dates in the file**.
3. Tap **Import … lines**. Lines already imported are skipped.

## Match the lines

Each imported line shows under **To match**:

- If the app finds the same receipt or payment, tap **Match**.
- If it is missing in the app, choose where it goes, **An account** or **A customer or supplier**, and tap **Create and match**. Tick **Remember this as a bank rule** to do the same next time automatically. See [Bank rules](/manager-guide/bank-rules).
- A line you do not need, tap **Ignore**.

A customer or supplier amount is applied to their oldest unpaid invoices.

## Reconcile and save

1. Open **Reconcile** and enter the **Statement date** and the **Closing balance on statement**.
2. Tick the items that appear on the statement, or **Tick all**.
3. When the **Difference** is zero, tap **Save reconciliation**.

Items in the app that are **Not yet on statement**, such as a cheque not cleared yet, stay open for next time. Earlier results are under **Saved reconciliations**.

## Tips

- Reconcile once a month at least, as soon as the statement arrives.
