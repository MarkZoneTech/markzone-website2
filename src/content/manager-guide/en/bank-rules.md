---
title: Bank rules
description: Teach MarkZone Manager where recurring bank statement lines go, such as DEWA to electricity and water with VAT, so reconciliation is faster each month.
section: banking
order: 9
updated: 2026-12-16
---

A bank rule tells the app where to post a statement line that contains some text. For example, every line containing "DEWA" goes to Electricity & water with 5% VAT. When you import a statement, the rule suggests the posting, and you only confirm it.

## Make a rule

1. Open **Bank reconciliation** and tap **Bank rules**, then **New rule**. Or tick **Remember this as a bank rule** while you create an entry from a statement line.
2. Fill in:
   - **When the description contains**: the text, for example `DEWA`.
   - **Account**: the bank account it applies to, or **Any account**.
   - **Money**: In or Out.
   - **Post to**: **An account** (with the **Tax**) or **A customer or supplier**.
   - **Description**: the text for the new entry.
3. Tap **Save**.

## Tips

- Use short, exact text that the bank always prints, such as the company name, not the date or a reference number.
- A rule you no longer need can be made **Inactive**.
