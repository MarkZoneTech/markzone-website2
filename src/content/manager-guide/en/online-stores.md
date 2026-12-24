---
title: Online stores
description: Bring the orders of your online store into MarkZone Manager as sales orders, link locations and products once, and see how much stock the store may sell.
section: sales
order: 15
updated: 2026-12-24
---

The **Online stores** page turns the orders of your online store into sales orders, ready to pick and deliver. It also works out how much of each product the store may sell. It is in the side menu under **Sales**, and shows only when online stores are switched on for your business.

You can add Shopify, WooCommerce and Wix stores, and more than one of each. **Shopify** stores can be connected; WooCommerce and Wix cannot be connected yet. You can add any store and choose its settings first. Locations and products appear once the store is connected.

## Set it up

Open **Online stores**, choose your store type, and go to the **Setup** tab. The box at the top lists what is still missing.

1. **Name**: shows on the sales orders before the order number, so give each store its own name.
2. **Customer**: all orders of this store go to this customer, for example "Online customers". The buyer's own name, phone and address stay on the store order.
3. **Orders from**: the first day to bring orders in. Older orders come in only if they are still to be sent.
4. **Tax code for lines without VAT**: used for products the store sells without VAT.
5. **Wait until the order is paid**: leave it off if you sell with cash on delivery.
6. **Safety quantity**: pieces kept back from each product in each location, so the store never sells the last ones.
7. Tap **Save**.
8. **Locations**: choose the MarkZone location for each store location. The order leaves from there.
9. **Products**: a product links by itself when its SKU equals the item code here, or its barcode is the same. Link the others once. Use the search if you have many.

Locations and products save as soon as you choose them.

Link each store location to its own location, and each item to one store product only. If two are linked to the same one, the setup box tells you and no stock is sent for it.

## Connect Shopify

You need to be the owner of the Shopify store, or have permission to install apps in it. Orders in Shopify must use the same currency as your business here.

1. In your Shopify admin, open the **MarkZone WMS** app. If you do not have it, install it first.
2. Shopify lists the access the app needs. Allow it.
3. Shopify brings you to MarkZone. Sign in if you are asked to.
4. Choose the **Business** the store belongs to. If you prepared the store here before, choose it under **Store settings**.
5. Tap **Link the store**.

The locations, products and open orders arrive in a minute or two. After that, new orders arrive by themselves. **Process now** fetches them at once.

If **Setup** says that the live link is not available yet, ask MarkZone when it opens.

| What you see | What to do |
|---|---|
| Shopify no longer accepts the connection | Tap **Connect again** in **Setup** |
| The MarkZone app was removed in Shopify | Tap **Connect again**. Your settings and links are still here |
| The store is closed or its plan has ended | Reopen the store in Shopify. Orders then arrive again by themselves |

**When stock is sent:** if Shopify shows a quantity MarkZone does not expect, MarkZone reads the new orders first and only then corrects the number. A quantity you change by hand in Shopify is replaced within a day, so change stock in MarkZone.

**When a buyer asks for their data:** the request shows in **Setup** with the order numbers. Open those orders, send the buyer what is shown, and tap **Done**. If a buyer asks to be forgotten, their name, address and note are removed from the store orders by themselves.

## Orders

One store order can leave from two locations. You then get one sales order for each location.

| Status | What it means |
|---|---|
| New | Just arrived, not processed yet |
| Waiting | Not paid yet, or on hold in the store |
| On hold | Something is missing. The reason shows next to it |
| Error | The sales order could not be made. The reason shows next to it |
| Sales order made | The sales order is in MarkZone Manager |
| Changed in the store | The order was changed or cancelled in the store after you started on it here. Check it before you deliver |
| Needs a look | Something only you can settle, such as a refund in the store without a credit note here. The reason shows next to it |
| Total differs | The sales orders do not add up to the total in the store |
| Finished in the store | It was already sent, so nothing is made here |
| Cancelled | Cancelled in the store |
| Deleted here | You deleted its sales order. It is not made again |
| Entered by hand | You entered it yourself, so nothing is made from it |

Tap an order number to see the buyer, the delivery address, the items and a link to the sales order. Fix the reason in **Setup**, then tap **Try again**, or **Process now** for all of them.

If you already entered the order yourself, open it and tap **Entered by hand**. No sales order is made, and the order no longer holds stock.

## Tell the store about deliveries and returns

In **Setup**, under **What Shopify is told** (or the name of your store), choose:

| Setting | What it does |
|---|---|
| Send deliveries | A delivery note here marks the items as sent in the store |
| Wait for the tracking number | The delivery is sent only once you enter its tracking number |
| Shopify emails the buyer | The buyer gets the store's own message with the tracking details |
| Send returns | Goods you take back here are recorded as a return in the store |

To add the tracking details, open the store order or the delivery note. Fill in the **Courier**, the **Tracking number** and the **Tracking link**, then tap **Save**. You can correct them later, and the store gets the new ones.

Next to each delivery you see whether the store knows about it. If it **Could not be sent**, read the reason, fix it, and tap **Send again**.

Money is never paid back from here. Refund the buyer in the store itself.

## Invoices and receipts

MarkZone can make the invoice and the receipt of each store order. In **Setup**, under **Invoices and money**, choose:

1. **Make the invoice**
   - **Never, I make it myself**: you make invoices from the sales orders.
   - **When paid or sent, whichever is first**: suits most stores. A cash on delivery order is invoiced for what each delivery note says.
   - **When the goods leave**: one invoice for each delivery. If the customer paid in an earlier month, the order is marked so you can check the VAT period.
2. **Orders placed from**: orders placed before this day are left to you.
3. **Money goes to**: the bank or cash account the payments arrive in. Choose **Do not make receipts** to enter them yourself.
4. Tap **Save**.

The invoices, receipts, credit notes and refund payments of an order show in its window. If a paid order is cancelled in the store before you start on it, MarkZone makes the credit note, and the refund payment if it made a receipt.

MarkZone leaves an order to you when you invoiced it by hand, when you deleted its automatic invoice or receipt, when only part of it is paid, or when its total is not the same as in the store.

The payment company keeps a fee. Enter that fee yourself when it pays you.

## Stock to sell

For each product and location you see the quantity **In stock**, the quantity the **Store may sell**, and the quantity **Last sent**.

The store may sell your stock less:

- open sales orders
- store orders that are still waiting here
- blocked stock, such as goods on hold after a quality check
- sales from a connected till that are not booked yet
- the safety quantity

Turn on **Send the stock** in **Setup** when these numbers are right. MarkZone then replaces the quantities in the store with its own.

## Common reasons for a hold

| Reason | What to do |
|---|---|
| Product not linked | Link the product in **Setup** |
| Store location not linked | Choose its location in **Setup** |
| Choose the customer for this store | Choose the **Customer** in **Setup** and tap **Save** |
| The order is in another currency | Enter this order yourself, then tap **Entered by hand** |

## Tips

- To stop for a while, tap **Pause** in **Setup**. Tap **Resume** to continue.
- **Remove store** stops new orders, and MarkZone forgets its access to the store. The sales orders already made stay. If you link the same Shopify store again, its orders come back and nothing is made twice.
- Shopify takes whole quantities only. A delivery of 1.5 cannot be sent to it.
- You need the **Online store setup** permission to change the setup, and permission for sales orders to see and process the orders. To enter tracking details you need permission to change delivery notes. The person who processes the orders also needs permission to make sales invoices, receipts, payments and credit notes, if MarkZone makes them.
