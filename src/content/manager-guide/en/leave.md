---
title: Leave
description: Ask for leave, approve or refuse it, and follow each employee's annual leave balance in MarkZone Manager, with approved days carried to the payslip.
section: payroll
order: 8
updated: 2026-12-23
---

Employees ask for leave, their manager approves it, and the app keeps the annual leave balance. Leave is part of **Business extras**. If you don't see it in the side menu, ask MarkZone to switch it on.

## Before you start

1. Open **Payroll**, then **Employees**, and open an employee.
2. Under **Leave and documents**, choose the **Manager** who approves their leave.
3. To let the employee ask by themselves, choose their **App user**. Only an owner or admin can do this. The employee then sees only their own leave, and a manager also sees their team's. They need no payroll rights.
4. Check the **Joining date**, **Annual leave (days per year)** and **Leave days brought forward**. The balance is worked out from them.

## Ask for leave

1. Open **Payroll**, then **Leave**, and tap **New leave request**.
2. Choose the **Employee** and the **Type of leave**.
3. Choose the **First day of leave** and the **Last day of leave**, or turn on **Half day**.
4. Type a **Reason** if you like, and tap **Send request**.

If you may approve this leave, you can turn on **Approve it now**.

## Approve or refuse

Requests waiting for you show on the dashboard. Open **Leave**, tap **Approve** or **Refuse**, and add a note if needed. The employee's manager can decide, and so can an owner, an admin or anyone with the approval right who may see employees. Only an owner or admin can approve their own leave.

To cancel an approved leave, tap **Cancel leave**. If a payslip already counted the days, the app names it so you can correct it.

## The balance

The **Balances** tab shows annual leave only:

- **Earned**: the days brought forward plus the days earned up to today.
- **Taken or booked**: approved annual leave, with coming leave, plus leave days typed on payslips.
- **Left**: earned less taken.

## Leave types

Under **Leave types**, choose for each type whether it uses the annual balance, is paid without using it, or is unpaid. Choose **Calendar days** or **Working days only**. Working days leave out your weekend and [public holidays](/manager-guide/payslip-items). You can also set a **Limit per year**. The app then warns when a request goes over it, but doesn't stop it. Set the limits as your contracts and the labour law say.

## On the payslip

- A new payslip takes the approved annual leave of its pay period as its **Leave days**, unless you type a number.
- Paid leave with no punch isn't an absence.
- Unpaid leave isn't deducted by itself. Use `unpaid_leave_days` in a formula, for example `basic / days * unpaid_leave_days`. See [Payslip items](/manager-guide/payslip-items).

## Tips

- A day of unpaid leave with no punch also counts in `absent_days`. Don't deduct it twice.
- A type that is already used can't change how its days are counted. Add a new type.
