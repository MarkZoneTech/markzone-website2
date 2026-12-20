---
title: Sales orders
description: Record confirmed customer orders in MarkZone Manager, track what is still to invoice, and invoice one order in parts or several orders in one invoice.
section: sales
order: 3
updated: 2026-12-16
---

A sales order records what a customer has confirmed they will buy. Like a quote, it does not touch your accounts. It helps when you deliver or invoice in parts, because it shows what is still to invoice.

## Make a sales order

1. In the side menu, open **Sales**, then **Sales orders**.
2. Tap **New sales order**.
3. Choose the **Customer**, check the **Date**, and set the **Delivery date** if you have one.
4. Add the lines: **Item**, **Description**, **Qty**, **Unit price**, **Disc. %**.
5. Tap **Save**.

To start from a quote instead, open the quote and tap **Create sales order**.

## Invoice an order

1. Open the order.
2. Tap **Create invoice**. The invoice copies the customer and the lines.
3. Change the quantities if you are invoicing only part of the order, then tap **Save**.

Under the order, **Still to invoice** shows each line's **Ordered**, **Invoiced** and **Remaining** quantities. Invoice the rest later in the same way.

## Several orders in one invoice

1. In the **Sales orders** list, tick the orders. They must be for the same customer.
2. Tap **One invoice from … selected**.

If some orders have prices including VAT and others not, make one invoice for each kind.

## Stock held for orders

An open sales order holds the stock it still needs, so you don't sell it twice.

- What an order holds = ordered minus what is already invoiced or delivered. A carton counts all its pieces.
- On the order you see what it holds. **Release stock** lets it go while the order stays open; **Hold stock again** takes it back. A cancelled order holds nothing.
- **Stock → Stock on hand** shows **Reserved** and **Available**. Tap a reserved number to see which orders hold it.
- When a new invoice or order needs stock that other orders hold, you see a warning with what is free. It is only a warning: nothing is blocked.
- Reorder suggestions count reserved stock as already gone.

## Advance payments (deposits)

Customer pays part before you deliver? Take the advance on the order.

1. Open the sales order. Under **Advances on this order**, type the advance before VAT (for example 300) and tap **Make advance invoice**.
2. The app makes a tax invoice for the advance (300 + VAT) and opens it. VAT is due on an advance when you receive it, so this invoice goes in your VAT return.
3. The customer pays it with a normal receipt.
4. When you deliver, make the invoice from the order. A box says the order has an advance not yet taken off: tap **Take the advance off**. A line "Less advance received" takes off the 300 and its VAT, so the customer pays only the rest.

- The order shows what was invoiced as advance, what was taken off and what is left.
- Advances can't add up to more than the order.
- The advance sits in the **Customer advances** account (a liability) until it is taken off.

## Order status

| Status | Meaning |
|---|---|
| Open | Nothing invoiced yet |
| Part invoiced | Some quantities are invoiced |
| Invoiced | Everything is invoiced |

## Tips

- Print or send the order as an order confirmation with **Print** or **WhatsApp**.
- The order itself never changes stock. Stock moves with the invoice, or with the delivery note if you track deliveries. See [Delivery notes](/manager-guide/delivery-notes).
