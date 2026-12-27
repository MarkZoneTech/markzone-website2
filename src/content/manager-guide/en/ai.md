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
- In Claude, open the + menu → MarkZone Manager for ready-made prompts: Show me how to use it, Help me record something, Morning brief, Enter supplier bills, Enter customer orders, Chase overdue invoices, Month review, Cash outlook and Warehouse today.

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

## Ask about your cash

Ask "Will we have enough cash for the next two months?" MarkZone Manager works out the forecast from your books, and the AI explains it: the lowest week, what causes it, and which amounts are only estimates.

You can also try "What if customers pay 15 days late?" or "Can I buy a van for 60,000 in February?" Nothing is saved. The same forecast is in [Reports](/manager-guide/reports), if your business has it.

## Ask for a check of your books

Ask "Did we enter any supplier bill twice?" or "Is anything unusual this month?" MarkZone Manager looks for possible double entries and unusual amounts, and the AI tells you which documents to open. It changes nothing. You mark a finding as fine in [Reports](/manager-guide/reports) → **Things to check**, if your business has it.

## Ask about the warehouse

This needs the [warehouse](/manager-guide/warehouse) module.

- **What expires next month?** You get the lots, quantities and places, earliest first. It needs lot numbers and expiry dates switched on, and it tells you when some stock has no date.
- **Where is this item?** You get every location and bin with its quantity. You can ask by name, code or barcode.
- **Make a pick list for today.** It takes the orders whose **Ship by** date is today or earlier. For orders without a date, it asks you which to pick. You see the lists first, and they are saved after your yes.

A pick list doesn't move any stock. Your team picks and scans it in **Warehouse mode → Pick** as usual.

## Disconnect

**My AI connections** lists your connected apps. Tap **Disconnect** to stop one at once. You can also disconnect from the AI app.

Administrators see **AI use in this business**, and can turn a user off to stop their AI app using this business.
