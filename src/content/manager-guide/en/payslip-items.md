---
title: Payslip items
description: Set up payslip earnings, deductions and employer contributions in MarkZone Manager, with formulas for absences, and set your weekends and public holidays.
section: payroll
order: 6
updated: 2026-12-23
---

Payslip items are the lines on a payslip, such as Basic salary, Housing, an absence deduction or a pension contribution. Each item posts to its own account.

## Item kinds

| Kind | Posts to |
|---|---|
| **Earnings** | Their expense account |
| **Deductions** | Their account, for example Employee advances |
| **Employer contributions** | The expense and the liability |

The net pay goes to "Salaries payable" for each employee.

## Add an item

1. In the side menu, open **Payroll**, then **Payslip items**.
2. Under **Earnings**, **Deductions** or **Employer contributions**, type the name in **New item** and tap **Add**.
3. On the new line, type the **Name (Arabic)** and choose the **Account**. An employer contribution also has an **Expense account**.
4. Give it a short **Code**, such as basic or housing, if formulas will use it.
5. For earnings, set the **WPS part** (**Fixed** or **Variable**), and whether it **Counts for gratuity** and **Counts for leave salary**.

Changes are saved as you make them.

## Formulas

An item can have a **Formula** instead of a fixed amount, for example `basic * 25%` or `300 / days * worked_days`. You can use these words:

| Word | Means |
|---|---|
| days | Days in the pay period |
| worked_days | Days worked |
| present_days | Days with a punch, plus weekends and public holidays |
| working_days | Days that are not weekends or holidays |
| absent_days | Working days with no punch |
| annual_leave_days, unpaid_leave_days | Approved [leave](/manager-guide/leave) days in the pay period (Business extras) |
| attended_hours | Hours from first to last punch each day |

An absence deduction can be `basic / days * absent_days`. A code already holds the amount for this payslip, pro rata for joiners and leavers, so don't divide it by days again.

Turn on **All employees** to put a formula item on every payslip, or switch it on in an employee's salary structure.

## Paying out provisions

Under **Pays out**, an item can pay from the **Gratuity provision**, the **Leave salary provision** or the **Air ticket provision**. Use it on the final settlement or when an employee takes leave. Leave it on **Nothing (normal earning)** for normal items.

## Weekends and public holidays

On the same page, under **Weekends and public holidays**, choose your **Weekend** days. Under **Public holidays**, tap **Add holiday** and type the **Date** and the **Holiday name**. These days count as present in formulas.

## Tips

- An item used on payslips can't be deleted. Turn off **Active** instead.
- See [Payslips](/manager-guide/payslips) and [Attendance](/manager-guide/attendance).
