---
title: Chart of accounts
description: Manage the chart of accounts in MarkZone Manager, with groups, sections, cash flow categories, registers and import from Excel.
section: settings
order: 4
updated: 2026-12-17
---

The chart of accounts is the list of all accounts your transactions go to. Every report is built from it.

## Add an account

1. In the side menu, open **Settings**, then **Chart of accounts**, and tap **New account**.
2. Type the **Code**, the **Name** and the **Name (Arabic)**.
3. Choose the **Section**: **Assets**, **Liabilities**, **Equity**, **Income** or **Expenses**.
4. Choose the **Group** it is shown under, or **No group**.
5. Choose the **Cash flow category**, used by the cash flow statement.
6. Choose a default **Tax code** if the account usually has VAT.
7. Under **Keeps a register of**, choose what the account tracks, if anything. See below.
8. Tap **Save**.

Use **New group** to add a heading, such as "Current assets".

## Registers

| Keeps a register of | Used by |
|---|---|
| **Nothing (normal account)** | Most accounts |
| **Fixed assets (cost)** and **Fixed assets (accumulated depreciation)** | [Fixed assets](/manager-guide/fixed-assets) |
| **Investments (units and market value)** | [Investments](/manager-guide/investments) |
| **Capital accounts (partners)** | [Capital accounts](/manager-guide/capital-accounts) |
| **Special accounts** | [Special accounts](/manager-guide/special-accounts) |

## Import from Excel

Tap **Import from Excel** and paste rows with these columns: code, name, name_ar, section (asset, liability, equity, income or expense) and group. New codes are added and existing ones are updated.

## Tips

- Accounts marked **System** are used by the app itself and can't be deleted.
- An account with transactions can't be deleted. Make it **Inactive** instead.
