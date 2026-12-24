---
title: Online stores
description: Bring the orders of your online store into MarkZone Manager as sales orders, link locations and products once, and see how much stock the store may sell.
section: sales
order: 15
updated: 2026-12-24
---

The **Online stores** page turns the orders of your online store into sales orders, ready to pick and deliver. It also works out how much of each product the store may sell. It is in the side menu under **Sales**, and shows only when online stores are switched on for your business.

You can add Shopify, WooCommerce and Wix stores, and more than one of each. **Connecting to the store itself is not available yet.** You can already add the store and choose its settings. Locations and products appear once the store is connected.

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
| Total differs | The sales orders do not add up to the total in the store |
| Finished in the store | It was already sent, so nothing is made here |
| Cancelled | Cancelled in the store |
| Deleted here | You deleted its sales order. It is not made again |
| Entered by hand | You entered it yourself, so nothing is made from it |

Tap an order number to see the buyer, the delivery address, the items and a link to the sales order. Fix the reason in **Setup**, then tap **Try again**, or **Process now** for all of them.

If you already entered the order yourself, open it and tap **Entered by hand**. No sales order is made, and the order no longer holds stock.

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
- **Remove store** stops new orders. The sales orders already made stay.
- You need the **Online store setup** permission to change the setup, and permission for sales orders to see and process the orders.
