---
title: Approvals
description: Make documents above an amount wait for an administrator's approval in MarkZone Manager before they are posted, then approve or reject them.
section: settings
order: 18
updated: 2026-12-23
---

Approvals make some documents wait for a manager before they reach the accounts, for example purchase invoices above AED 10,000.

## Set the rules

1. In the side menu, open **Approvals**.
2. Under **Approval rules**, choose the **Document type** and type the amount under **From amount**.
3. Tap **Add rule**. Keep it **Active**.

Documents of that type, at or above the amount, saved by users who can't approve, then wait for an admin or a user with the "Approvals" permission.

## Approve or reject

**Waiting for approval** lists the documents with their **Date**, **Reference**, **Description** and **Total**.

- Tap **Approve** to post the document to the accounts.
- Tap **Reject** and type the **Reason for rejecting**.

A waiting document shows a notice that it is not posted yet. A rejected one shows the reason. The user changes it and saves it to send it again.

In the lists of journal entries, transfers, expense claims, stock adjustments and contras, a waiting document carries the sign **Waiting for approval**.

A [contra](/manager-guide/contra) is a receipt and a payment. Approving or rejecting one decides both. A rejected contra is deleted and made again.

## Tips

- For stock adjustments, use 0 under **From amount**. An adjustment has no amount when it is saved, so a higher number never stops one.
- With **Business extras**, this page also shows [sales stopped by credit control](/manager-guide/credit-control) and [purchase requests](/manager-guide/purchase-requests).
- Give the "Approvals" permission in [Users and permissions](/manager-guide/users-and-permissions).
