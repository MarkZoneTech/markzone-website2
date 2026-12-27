---
title: AI assistant
description: Connect Claude, ChatGPT or Gemini to MarkZone Manager and ask about your business, make invoices or check overdue payments by chat or voice.
section: settings
order: 20
updated: 2026-12-27
---

The AI assistant connects MarkZone Manager to your own AI app: Claude, ChatGPT or Gemini. Then you can ask about the business, or ask it to do things, in chat or by voice.

> **AI can make mistakes.** It can misread a document or explain something wrongly. Check figures and entries in MarkZone Manager before you rely on them. For tax and important accounting decisions, ask your accountant.

## Before you start

- The AI assistant connector is an add-on. If the page says the business doesn't have it yet, ask MarkZone to turn it on.
- The AI runs on your own plan in that AI app. MarkZone does not charge for the AI messages.

## Connect your AI app

1. In the side menu, open **AI assistant**.
2. Under **Connect Claude, ChatGPT or Gemini**, tap **Copy** to copy the address.
3. Add it as a connector in your AI app:
   - **Claude**: claude.ai or Claude Desktop → Settings → Connectors → Add custom connector. It then works in the Claude phone app too.
   - **ChatGPT**: chatgpt.com → Settings → Apps & Connectors → Advanced → Developer mode → Create. Your ChatGPT plan must allow custom connectors.
   - **Gemini**: gemini.google.com → Settings → Connected apps → Add custom app.
4. The AI app opens a MarkZone page. Sign in with your MarkZone email and password, check the businesses listed, and tap **Allow**.

No key is needed.

## What you can ask

Talk to it like a colleague who knows your books. For example: "How were sales this month?", "Who owes us the most?" or "Make an invoice for Al Noor Trading."

- It can see and do only what you can in the app: the same businesses, modules and permissions.
- It asks you before it creates, changes or deletes anything, and every action is recorded in [History](/manager-guide/settings-history).
- In Claude, open the + menu → MarkZone Manager for ready-made prompts: Show me how to use it, Help me record something, Morning brief, Enter supplier bills, Enter customer orders, Chase overdue invoices, Contracts review, Month review, Cash outlook and Warehouse today.

## Let it guide you

**Using the app.** Ask "How do I make a credit note?" or "Show me how to use MarkZone Manager, step by step." The AI answers from this manual, names the exact buttons, and gives you a link to the screen. If the manual doesn't cover something, it says so.

**Recording things correctly.** Tell it what happened, such as "The owner took 5,000 from the cash box" or "We bought a car." It asks for what is missing, explains what goes up and down in your books, and offers to prepare it. Nothing is saved before your yes.

- It doesn't replace your accountant. It tells you when a decision is one for them.
- For tax rules, it is told to use only the official UAE government websites, or to say that it can't confirm the answer.

## Enter a supplier bill

1. In your AI app, attach the bill as a PDF or a clear photo and write "Enter this supplier bill." You can attach several.
2. The AI reads the bill. MarkZone Manager finds the supplier, items, accounts and VAT codes, and tells you what doesn't fit. If the supplier is new, it asks you to add it first.
3. Say yes, and it saves a **draft** purchase invoice and gives you the link.
4. Open the draft. The box at the top compares the totals on the bill with the draft and lists what to check.
5. Attach the original bill at the bottom of the page, then tap **Post invoice**.

A draft is not in your accounts until you post it in the app; the AI app can't post it. A bill that is already entered is refused.

### The bill is already paid

Say so: "This is an expense, paid by card from the Emirates NBD account." The AI saves it as a draft **payment** with expense lines instead of a purchase invoice, and the shop doesn't have to be in your supplier list. Open the draft, check the account it was paid from, then tap **Post expense**. If the AI saved it the wrong way, tell it, and it replaces the draft.

Use an invoice, not an expense, when you still owe part of the bill or when the goods go into your stock.

## Enter a customer's order

1. In your AI app, paste the customer's email or WhatsApp message, or attach the order as a PDF or photo, and write "Make a draft sales order from this." If your AI app is connected to your mailbox, you can ask it to read the email there.
2. MarkZone Manager finds the customer and the items. If something isn't clear, such as which item or how many, you are asked.
3. Say yes, and it saves a **draft** sales order and gives you the link.
4. Open the draft, read the box at the top, then tap **Confirm order**.

- The prices are always yours: from your quote, the customer's price list or the item. If the message says another price, you see both.
- You are warned when the email came from an address you don't have for this customer, or the delivery address is new. Call the customer before you confirm.
- An order that is already entered is refused. A draft doesn't hold any stock.

## Items, stock and orders

Ask in your own words. You see the result first, and it is saved after your yes.

- **Items**: "A box of this item holds 12, and this is its barcode." You can also set reorder levels, add sizes and colours, or merge two items that are the same. Merging can't be undone.
- **[Price lists](/manager-guide/price-lists)**: "Make a wholesale list 10% below our prices, and put Al Noor Trading on it."
- **[Reorder](/manager-guide/reorder)**: "What is running low?" and then "Make the purchase order for this supplier." The order is not sent to the supplier; you share it.
- **[Sales orders](/manager-guide/sales-orders)**: hold or release the stock of an order, or make the invoice for an advance. Say whether the amount includes VAT.
- **[Purchase requests](/manager-guide/purchase-requests)**: write a request, approve or refuse it if you are an approver, then ask for quotes or make the order.

If a feature is switched off for your business, the AI tells you.

## Remind customers and charge late fees

- **[Payment reminder](/manager-guide/payment-reminders)**: ask "Remind Al Noor Trading about their overdue invoices." You get a WhatsApp link with the message ready, and you press send yourself. If you ask for email, it goes out from your business mailbox right after your yes.
- **[Late fees](/manager-guide/late-fees)**: you say the fee. It makes an invoice for every customer who is late, not just one, so read the list before you say yes.

## Open an attached file

Ask "Show me the file attached to this bill." You get a link that works for 5 minutes. To attach a new file, open the document in the app.

## Enter a bank statement

Attach the bank statement as a PDF, a photo or an Excel file and say "Enter this statement."

1. The AI reads every line. MarkZone Manager checks that the lines explain the opening and closing balance. If they don't, a line is missing or misread, and nothing is imported.
2. It shows which lines are already in your books, and matches them after your yes.
3. For the rest, it uses your [bank rules](/manager-guide/bank-rules), or asks you what each line is. Then it makes the receipt or payment.
4. Ask "Is the bank reconciled?" You see what is on one side only.

A line you imported before is skipped. Check the entries in [Bank accounts](/manager-guide/bank-accounts).

## Bank, accounts and assets

- **[Bank accounts](/manager-guide/bank-accounts) and [rules](/manager-guide/bank-rules)**: "Every month SALIK goes to motor vehicle expenses." You see only the last 4 digits of an account number or IBAN.
- **Cheques**: "The cheque of Al Noor Trading was cleared today." It can also be deposited or bounced.
- **[Cash closing](/manager-guide/cash-closing)**: say how much cash you counted, or how many notes and coins. It shows the difference before it closes the day.
- **[Chart of accounts](/manager-guide/settings-chart-of-accounts), [tax codes](/manager-guide/settings-tax-codes) and [exchange rates](/manager-guide/settings-currencies)**: add one or change one. A tax code that is already on documents keeps its rate.
- **[Fixed assets](/manager-guide/fixed-assets)**: add an asset, record the depreciation up to a date, or take a sold asset out. Depreciation is for all assets together.
- **[Investments](/manager-guide/investments)**: save a price and record the gain or loss.

## VAT return and corporate tax

- **[VAT return](/manager-guide/vat-returns)**: "Save the VAT return for the last quarter." It shows every box and what you pay or get back.
- **[Corporate tax paper](/manager-guide/corporate-tax)**: "How much corporate tax will we pay for this year?" MarkZone Manager works out the figures, not the AI. The AI asks you what the books don't show, such as losses from earlier years. This needs Business extras.

Nothing is sent to the Federal Tax Authority. You file and pay in EmaraTax yourself, then tell the AI "I filed it" with the reference. Ask your tax adviser to check the figures first.

## Employees and payroll

- **[Employees](/manager-guide/employees)**: "Add Sara, cook, basic 3,000 and housing 1,000, from 1 October." You can attach a photo of the Emirates ID or contract. You see only the last 4 digits of long numbers.
- **[Payslips](/manager-guide/payslips)**: "Make this month's payslips." You see the total and every employee before you say yes. Then ask for a change, such as "Add 300 overtime for Ahmed."
- **[WPS file](/manager-guide/payroll-reports)**: "Is the WPS file ready?" It lists what is missing or wrong. You download the file in the app, because it holds full account numbers.
- **[Advances](/manager-guide/employee-advances)**: say how much, the monthly installment and where it was paid from.
- **[Leave](/manager-guide/leave)**: ask for leave, approve it or cancel it. "How many days does Ahmed have left?"
- **[Attendance](/manager-guide/attendance)**: add a punch someone forgot.
- **[Employee documents](/manager-guide/employee-documents)**: "Which visas expire soon?"

Making payslips pays nobody. Pay from your bank, then say "I paid the November salaries" to record it. Leave and employee documents need Business extras.

## Contracts, visits and projects

- **[Contracts](/manager-guide/contracts)**: "Make a one-year maintenance contract for Al Noor, 1,000 a month, from 1 January." It starts from your [template](/manager-guide/contract-templates) or from a quote. You see the draft before it is saved.
- **Moving a contract on**: "Al Noor signed today." You can also approve, hold, renew or end a contract. Before you end one, ask what is left to settle.
- **Invoices**: "The first stage is finished, make the invoice." It is saved as a draft unless you ask to post it. The same works for a monthly period, hours worked and progress claims.
- **Variations and guarantees**: "Add 5,000 for extra lighting" or "Which security cheques expire soon?"
- **[Visits and requests](/manager-guide/field-service)**: "The AC at Al Noor is not cooling, send Ahmed tomorrow." A technician sees only their own visits.
- **[Projects](/manager-guide/projects)**: "Which project makes the most profit?" You can also add a project, its budget and [hours to invoice](/manager-guide/billable-time).
- **[Alerts](/manager-guide/contract-alerts)**: "What needs my attention in contracts?"

Drawn signatures stay in the app: your approver signs there, and the customer signs on the technician's screen. The AI can help you write a clause, but ask a lawyer to review it before you use it. Progress claims and project budgets need Business extras.

## Ask about your cash

Ask "Will we have enough cash for the next two months?" MarkZone Manager works out the forecast from your books, and the AI explains it: the lowest week, what causes it, and which amounts are only estimates.

You can also try "What if customers pay 15 days late?" or "Can I buy a van for 60,000 in February?" Nothing is saved. The same forecast is in [Reports](/manager-guide/reports), if your business has it.

## Ask for a check of your books

Ask "Did we enter any supplier bill twice?" or "Is anything unusual this month?" MarkZone Manager looks for possible double entries and unusual amounts, and the AI tells you which documents to open. It changes nothing. If you looked at a finding and it is fine, tell the AI, or mark it in [Reports](/manager-guide/reports) → **Things to check**, if your business has it.

## Ask about the warehouse

This needs the [warehouse](/manager-guide/warehouse) module.

- **What expires next month?** You get the lots, quantities and places, earliest first. It needs lot numbers and expiry dates switched on, and it tells you when some stock has no date.
- **Where is this item?** You get every location and bin with its quantity. You can ask by name, code or barcode.
- **Make a pick list for today.** It takes the orders whose **Ship by** date is today or earlier. For orders without a date, it asks you which to pick. You see the lists first, and they are saved after your yes.

A pick list doesn't move any stock. Your team picks and scans it in **Warehouse mode → Pick** as usual.

You can also hand over the desk work, a part at a time:

- **Goods that arrive**: "8 of the 10 laptops on PO-0012 came today." It records what your team counted, never simply what you ordered. Moving stock between [bins](/manager-guide/warehouse) and [locations](/manager-guide/stock-transfers) works the same way.
- **[Counts](/manager-guide/stock-counts)**: "Start a count of the main store" and later "we counted 14 laptops." You see the difference before the stock changes.
- **[Goods on hold and quality](/manager-guide/quality)**: "Put lot A12 on hold, the boxes are wet." A person decides if held goods can be sold.
- **Orders and deliveries**: "Which orders go out today?", "DN-0031 was delivered to Ali", or "nobody answered, try again tomorrow."
- **Cash from couriers**: give it the courier's statement. It matches the deliveries and tells you what is missing before anything is booked.
- **Returns**: "Al Noor sent back 2 phones from INV-0104, one is faulty." It prepares the return and the credit note.
- **Tasks and records**: tasks for your team, [temperature readings](/manager-guide/temperature), [customs details](/manager-guide/customs), [tools](/manager-guide/tools) and [goods you keep for others](/manager-guide/owner-stock).
- **Reports**: "What runs out in the next 30 days?" or "Who bought lot A12?"

People still do the physical work. Scanning, packing, handing parcels over with a signature, photos and finishing tasks stay in the app.

## Leads, till sales and online orders

Your AI app can keep your [leads](/manager-guide/leads) up to date while you drive or after a call:

- "Who should I call today?" or "Which leads have no next step?"
- "Gulf Kitchen wants a demo on Sunday at 10." It adds the follow-up.
- "We lost the Al Reef job, too expensive." It closes the lead and keeps the reason for your results.
- "New lead from Instagram, Sara, 050 123 4567." If the number is already a customer or a lead, it tells you first.

It can write a message for you, but you send it yourself.

For a till or an online store that is already connected:

- "Why are yesterday's till sales on hold?" It counts the reasons, for example an item that has no match here.
- "Match this one to our Banana Milkshake, then process." It matches [till items](/manager-guide/pos) and [store products](/manager-guide/online-stores), then books what was waiting.
- "Do the till totals agree with MarkZone this week?"
- "Add the Aramex number to order 1001."

Some settings reach your real online store, such as sending it your stock. Read the preview carefully before you say yes. Connecting a shop, connecting it again or removing it is done only on screen.

## Settings and History

Owners and admins can change how the business is set up without looking for the page:

- **[Business details](/manager-guide/business-details)**: "Our phone number changes from 1 January." Documents dated earlier keep the old details.
- **[Numbering](/manager-guide/settings-numbering)**: "Start invoice numbers with the year." You see the next number before you say yes.
- **[Mandatory fields](/manager-guide/settings-required-fields)**: "Nobody may save a customer without a mobile number."
- **[Printing](/manager-guide/settings-print) and [message texts](/manager-guide/settings-message-templates)**: footer, colours, the bank details on your invoices, and the text sent by WhatsApp or email.
- **[Lock date](/manager-guide/start-and-lock-dates)**: "Lock the books up to the end of November." It counts the drafts still waiting in that period.
- **Locations and [branches](/manager-guide/divisions)**: add, rename or delete one.

Compare a TRN or bank details with your own official paper, digit by digit, before you say yes. Customers pay to what is printed there.

Something went wrong? Ask "Who changed invoice INV-0104?" or "Bring back the customer we deleted yesterday." It finds the line in [History](/manager-guide/settings-history) and undoes it after your yes. If the record was changed again since then, it tells you what else would be lost.

The logo, stamp, email password, API keys, backup and restore stay on screen.

## Disconnect

**My AI connections** lists your connected apps. Tap **Disconnect** to stop one at once. You can also disconnect from the AI app.

Administrators see **AI use in this business**, and can turn a user off to stop their AI app using this business.
