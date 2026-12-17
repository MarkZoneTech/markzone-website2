---
title: Numbering
description: Set how MarkZone Manager numbers invoices, receipts and other documents, with templates, year and month codes, counters and resets.
section: settings
order: 3
updated: 2026-12-17
---

The Numbering page sets how each type of document gets its number, for example INV-2026-0001.

## Change a template

1. In the side menu, open **Settings**, then **Numbering**.
2. Find the **Document** and type its **Template**. You can use these codes:
   - `{YYYY}` the year, `{YY}` the short year, `{MM}` the month.
   - `{BRANCH}` the branch code.
   - `{SEQ:4}` the counter, with 4 digits.
   - Any other text, such as your initials, stays as it is.
3. Set the **Next number** if you need to start from a certain number.
4. Choose when the counter starts again under **Reset counter**: **Never**, **Every year** or **Every month**.
5. Tap **Save**.

## Lock number

With **Lock number** on, the app always gives the next number, and users can't type their own. Turn it off to let users type a number on the document.

## Tips

- When a template has `{YYYY}` and the counter resets every year, each year starts again at 1.
- Change the template before you start, so all numbers follow the same pattern.
