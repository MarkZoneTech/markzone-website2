---
title: Warehouse (WMS)
description: Switch on bins in MarkZone Manager, make hundreds of bin locations in one step, and set the UAE zone type of each warehouse.
section: inventory
order: 7
updated: 2026-12-24
---

The **Warehouse (WMS)** page is for businesses that run a real warehouse. It shows only when the warehouse module is switched on for your business. Your stock totals per location never change here: bins are places inside a location.

## Settings

- **Bins**: places inside a location, such as aisle, rack, shelf and bin. After switching this on, switch on bins for each location that needs them.
- **UAE pack**: the zone type of each warehouse (mainland, designated zone, free zone, customs bonded, excise designated zone). It also adds the HS code and country of origin, customs details and the excise mark. See [Customs and excise goods](/manager-guide/customs).
- **Batches and expiry**: lot numbers and expiry dates (see below).
- **Warehouse mode**: simple phone screens for warehouse staff (see below).
- **Receipts add stock**: goods received in Warehouse mode go into stock at once (see below).
- **Deliveries take stock out** (recommended): a delivery note takes the goods out of stock on its date (see below).
- **Blind receipt**: the receiver does not see the ordered quantity and counts what arrived. Owners, admins and full-access users still see it.
- **Quality checks and holds**: check goods when they arrive and keep goods that can't be sold apart. See **Quality checks and goods on hold**.
- **Bin limits and storage temperature**: limits for each bin, bins kept for one item, suggested put-away, and the [temperature log](/manager-guide/temperature).
- **Food, medicine and controlled items**: lots taken by earliest expiry, halal kept apart, food labels, medicine packs and a register for controlled items. See [Food, halal and controlled items](/manager-guide/food) and [Medicines and GS1 codes](/manager-guide/gs1).
- **Goods held for others**: consignment and storage goods, kept apart from your own stock. See [Goods held for others](/manager-guide/owner-stock).
- **Tools and equipment**: who has your own tools and when they come back. See [Tools and equipment](/manager-guide/tools).
- **Waves and couriers**: pick many orders in one walk (see **Waves** below). Part of the larger warehouse plans.
- **Packing station and packages**: scan goods into boxes with their own number, and move whole boxes or pallets (see **Packing station** below). Part of the larger warehouse plans.
- **Courier handover and cash on delivery**: scan parcels out to a courier, follow each delivery, and match the cash they collected (see **Hand parcels to a courier** below). Part of the larger warehouse plans.
- **Tasks, top-up and sets**: give each person their work, keep the pick bins filled, make sets, and pick kits by their parts (see **Tasks: who does what** below). Part of the larger warehouse plans.
- **Order planning and figures**: see which place each order should ship from, what orders wait for, goods the supplier sends straight to the customer, and how the warehouse is doing (see **Order planning** below). Part of the larger warehouse plans.
- **Which bin to empty first**: when an item sits in more than one bin, choose the first one on the walk, the oldest stock, the newest stock, the fullest bin (fewer stops) or the bin with the least (to empty it).

## Make bins in one step

1. Under the location, tap **Make bins**.
2. Fill in the zone (for example A), the aisles (1 to 10), and how many racks, shelves and bins each level has. Put 0 to leave a level out.
3. The box shows how many bins you get and the first and last code, for example A-01-01 to A-10-05.
4. Tap the button. Codes that already exist are skipped, so you can run it again safely after adding aisles.

The bin code is also its barcode, ready for labels.

## One bin, or delete bins

- Type a code (for example DOCK-IN) and tap **Add**.
- Tick bins and tap **Delete** to remove them.

## Stock in bins

Each location with bins shows **Stock in bins**: every item with its quantity on hand, what sits in each bin, and what is **not yet placed**.

- Sales, purchases and transfers change the location total as before. What is not in a bin shows as "not yet placed", so a warehouse with old stock starts with everything there and nothing changes in your accounts.
- Goods that were picked and delivered but are not invoiced yet are no longer on your shelves, so they are left out of the quantity here and out of what a count expects. With **Deliveries take stock out** off, your stock value and accounts change with the sales invoice.
- Tap **Move** on an item, choose where from (not yet placed or a bin), type or scan the bin to move to, and the quantity. Leave the bin empty to send stock back to "not yet placed".
- Tick **Make this the default bin** to remember the bin for that item.
- **Put away to default bins** moves everything not yet placed into each item's default bin in one step.
- You can't move more than a bin holds, and a bin that still holds stock can't be deleted.

## Labels

Print labels on a label printer roll (50 × 25, 58 × 40 or 100 × 50 mm) or on an A4 sheet of 24.

- **Items:** on the Items page tap **Print labels**, tick the items, choose how many labels and which barcode (the item's barcode, a carton barcode or the item code). Labels show the English and Arabic names, the price with the Dirham symbol, the barcode and, if set, the country of origin. Switch each part on or off before printing.
- **Bins:** on the Warehouse page tap **Labels** under a location: it prints the bins you ticked, or all the bins your search shows.
- In the print window choose your label printer, set the paper to the label size and the margins to none.
- Barcodes of 13 digits print as EAN-13 (shop barcodes); everything else prints as Code 128, which every scanner reads.

### Thermal rolls and your own size

- **Thermal roll 80 mm** and **58 mm** print one label after another on a thermal receipt or label roll, with no ink.
- **Custom size**: type the width and height in mm. With **Across** 1 each label is its own page (label printer or roll); with 2 or more the labels sit side by side on an A4 sheet. The size is remembered.

## Shipping labels

On a sales invoice, sales order or delivery note tap **Shipping label**. The customer's name, phone and address fill in, and the weight is worked out from the lines (item weight × quantity; a carton counts its pieces). Set the number of packages (one label each, "1 / 3"), and switch on **Cash on delivery** with the amount to collect. Changes are for the label only. Print on 100 × 150 mm (4 × 6 in), 100 × 100 mm, an 80 mm thermal roll or your own size. The document number prints as a barcode.

## Item warehouse details

When the warehouse module is on, each stock item has **Warehouse details**: the size of one piece, the weight and size of each packaging unit (carton, pallet), and with the UAE pack the **HS code** (customs) and **country of origin**. Type the HS code with or without dots (8471.30.00 is kept as 84713000).

## Lot numbers and expiry dates

For food, medicine, cosmetics and other goods with dates:

1. Turn on **Batches and expiry** in the warehouse settings.
2. Open the item and turn on **Lot numbers**. Turn on **Expiry date required** too if every lot must have a date.
3. On a **purchase invoice**, tap **Add lots** under the item and enter the lot number, expiry date and quantity printed on the goods. One line can hold several lots; together they must equal the line quantity.
4. On a **sales invoice**, tap **Lots** and then **Fill earliest expiry first**. Manager takes the lots that expire soonest and skips expired ones. A lot that has expired cannot be sold.

Lots also go on credit and debit notes, stock adjustments and stock transfers. A lot keeps the expiry date it was first given, and no lot can go below zero at a location. If a lot is refused (expired, on hold or not enough left), nothing is saved: pick another lot and save again.

**Stock by lot** on the warehouse page shows each lot, its expiry, the days left and the quantity at each location. "No lot" is stock that was bought or counted before you started entering lots.

## Lots and stock age

Open **Inventory → Lots and stock age**. It has these tabs:

- **Near expiry**: lots in stock that expire within the days you pick (7 to 180), at one location or all. Expired lots are marked red. Sell them first, write them off with a stock adjustment, or return them to the supplier with a debit note. The dashboard shows an alert when any lot expires within 30 days.
- **Recall by lot**: pick a lot to see the supplier it came from, every move between locations, and every customer who bought it, less what they returned. **Download CSV** gives you the customer list to contact.
- **Stock ageing**: how old your stock is, in six bands from 0–30 days to over a year, with its value. Age is counted first in, first out. Pick a location or an "as at" date if you need to. This tab works even without lot numbers.
- **Fast and slow movers**: what left your stock between two dates, by cost or by how often. Class A items make up the first 80%, B the next 15% and C the rest; "Not moving" had nothing go out. **Make count plans** makes a repeating [stock count](/manager-guide/stock-counts) for each class: fast items every month, medium every 3 months, slow and not moving every 6 months. Tap it again later to refresh the items in the plans.
- **Old stock value**: stock older than 180, 270 or 365 days, and stock whose selling price is below its cost. The price is the last sale before VAT, or the price on the item if it was never sold. Type your own estimate if you know better, and add your costs to sell as a percentage. **Below cost by** shows how much the stock may be worth less than you paid. Manager posts nothing: agree the write-down with your accountant and record it with a journal entry.

## Warehouse mode (phone screens)

Turn on **Warehouse mode** in the settings. A new menu item **Warehouse mode** opens big buttons for staff on a phone: **Tasks**, **Top up**, **Order planning** and **Warehouse figures** (when switched on), **Receive**, **Pick**, **Waves**, **Packing**, **Boxes and pallets**, **Handover**, **Deliveries** and **Cash on delivery** (when switched on), **Transfer**, **Returns**, **Count**, **Bins**, **Stock**, **Log** and **Offline**.

### Receive goods against a purchase order

1. Tap **Receive**. You see every purchase order still waiting for goods, the earliest expected first. "Part received" means some goods came already; "Late" means the expected date has passed. Set the **Expected** date on the card when the supplier tells you.
2. Tap **Receive this order**.
3. Scan each box with a USB or Bluetooth scanner, or tap **Camera** to use the phone. Each scan adds one; a carton barcode adds the pieces in the carton. You can also type the quantity or use − and +. A wrong scan beeps low and tells you.
4. With bins, choose **Put in bin**. Manager suggests the item's default bin, or the bin of its item group. With bin limits on, leave it on **Suggested bins** and Manager tells you where to put the goods.
5. With lot numbers, type the lot and expiry date printed on the goods. Tap **Another lot** if one line came in two lots.
6. Tap **Receive**. A goods receipt is made from the order, and the order shows what is still to come. Receive the rest when it arrives.

You can't receive more than is still to come on the order, except with **Blind receipt**.

### Receipts add stock

With this setting off, a receipt records what arrived and the stock goes in with the supplier invoice, as before.

With it on, the goods go into stock when they arrive, at the purchase order price without VAT, against the account **Goods received, not invoiced** (made for you). When the supplier's tax invoice comes, enter it from the purchase order as usual: it books the input VAT, clears "Goods received, not invoiced" and puts any price difference on the stock. It doesn't add the same goods twice. Input VAT is still claimed only from the supplier's tax invoice. Lots and bins on receipt need this setting.

### Picking and packing

**Pick** lists the sales orders with goods still to send, and recent delivery notes not picked yet. Tap **Start picking**: Manager makes a pick list that tells you which bin to take each item from, in the order you walk the bins. Nothing is posted yet: the order already holds the stock.

1. Scan a bin's label to work in that bin.
2. Scan each item. A wrong item, or one too many, beeps.
3. Tap **Save, finish later** if you stop half way.
4. Enter the packages and weight (Manager suggests the weight from the items), then tap **Finish and pack**.

Finishing takes the goods out of their bins and makes the delivery note with what you really picked. Anything you couldn't find stays on the order for a later pick list. Print the **Packing slip** (English and Arabic, no prices) for the box, and the delivery note for the customer to sign.

Two open pick lists never send people to the same pieces: what one list will take is left out of the next.

### Waves: many orders in one walk

Turn on **Waves and couriers** in the settings. Add your **Couriers** there, with the time each one leaves.

1. Open **Warehouse mode → Waves → New wave**. Choose the orders: by courier, by date, or by looking for a customer. **Late** marks orders whose day is over or whose courier has already left today. **Not enough stock** marks orders you can't fill completely.
2. With orders selected, you can set their courier and **Ship by** date in one go.
3. Choose how to pick. **Into totes**: every order gets a numbered tote or box, and the screen says which tote each piece goes into. **All together**: pick everything first, then the screen shows what goes to each order.
4. Tap **Make the wave**, then walk and scan as with a pick list. Two people can work in the same wave: each one's **Save** sends only what they picked.
5. Tap **Finish the wave**. Every order gets its own delivery note. Orders with nothing picked go back to the queue. If one order can't be finished, the others still are, and the screen tells you why.
6. **Print all packing slips** prints one page per order.

A wave holds up to 100 orders and leaves from one location. You can take one order out, or cancel the wave: its open orders go back to the queue.

### Packing station: scan goods into boxes

Turn on **Packing station and packages** in the settings. Pick the orders first: packing starts when an order has its delivery note.

1. Open **Warehouse mode → Packing**. Scan or type the number of the order, delivery note or pick list. After a wave, the tote number is shown next to each order.
2. Scan each item into the box. The app stops you when an item is not on the order, or when it is one too many.
3. Box full? Press **Close this box** and carry on with the next one. Every box gets its own number, such as PKG-000012. Type the weight if you know it; when all the items have a weight, the app fills it in.
4. After the last scan the box closes and the labels open for printing, one for each box, with its number as the barcode. Turn off **After the last scan, close the box and print the labels** if you want to do this yourself.

**Put in all that is left** is for small orders that you don't want to scan. **Cash to collect on delivery** is printed on the labels; it does not change the accounts. To correct a box, press the pencil. To take it apart, press the delete icon and throw its label away.

### Boxes and pallets in stock

Give goods that are already in stock a box or a pallet with its own number, and handle them as one.

- **On arrival:** save the receipt, then press **Make packages** in the message (with **Receipts add stock** on). Or open **Warehouse mode → Boxes and pallets → Make packages**.
- **Move:** scan the label of one or more packages, press **Move** and scan the bin. Everything inside moves with it.
- **Split:** make smaller packages out of a pallet, for example 4 boxes of 20. What you leave stays on the pallet.
- **Open:** the goods stay in the same place as loose pieces.

Packages never change how much stock you have. When someone picks from a bin, the app counts the loose pieces first, and then the oldest package in that bin. A red note tells you when the goods of a package that is not in a bin yet were already sold: count it.

### Hand parcels to a courier

Turn on **Courier handover and cash on delivery** in the settings, and add your couriers there. Tick **Our own van and driver** for your own deliveries. For a courier, paste the link of its tracking page and write {no} where the tracking number goes.

1. Open **Warehouse mode → Handover** and press the courier that is at the door.
2. Scan every parcel. Without package labels, type the number of the order or the delivery note. Each parcel shows how many of its boxes were scanned, for example 1 / 2.
3. Press the pencil to add the tracking number, or to correct the cash to collect.
4. Press **Hand over**, type the driver's name and plate, and let the driver sign. If a box is missing, the app names it and asks you first.
5. Print the list: addresses, boxes, cash to collect and the signature.

### Follow the deliveries

**Warehouse mode → Deliveries** shows what is on the way, what failed, what is coming back and what is finished.

- **Delivered:** the date, who received it, the cash collected, a signature and photos. These stay with the delivery note. You can also tick many parcels and mark them in one step.
- **Failed:** choose why, and the day of the next try. Then press **Try again**, or scan the parcel into a new handover.
- **Send back to us:** when the parcel is here, press **It is back with us**, and put the goods in stock with a return.
- **WhatsApp** opens a ready message to the customer with the tracking link. You press send yourself.

Marked the wrong parcel? Press **Undo**. It works until the cash was settled or paid.

### Cash on delivery: match what the courier paid

Cash a courier collected is money they owe you, not money in your bank. The app keeps it in an account of its own for each courier, in **Bank and cash accounts**, outside your total balance.

1. Open **Warehouse mode → Cash on delivery**. You see how much each courier still owes, and how much is on the way.
2. Tick the parcels the courier paid for. Or press **Use the courier's list** and paste the rows from Excel (or choose a CSV file): the app finds each parcel, and lists the rows that don't match.
3. Correct an amount if the courier paid less. Tick **The rest will not come** to close the difference; it goes to cash over / short.
4. Type the fees the courier took off, and choose the expense account. Choose VAT only when you have the courier's tax invoice. If you already entered the courier's bill, choose **The courier's bill, already entered** and the supplier.
5. Choose the bank account and press **Record the payment**.

The app records a receipt from each customer on the delivery day, moves the rest to your bank and books the fees. **Settle customers now** records the receipts before the courier pays. If a parcel in the list was not marked delivered yet, the payment marks it. **Undo** on a courier payment takes back the bank and fee entries; the customers stay settled.

Customers in another currency must be recorded by hand. These screens need the internet.

### Tasks: who does what

Switch on **Tasks, top-up and sets**. Then **Warehouse mode → Tasks** shows each person their own work first, then the urgent work.

- Pick lists and waves come into the list by themselves. To give one to somebody, open it and choose a name under **For**. Or tick several tasks in the list and press **Give**.
- **New task** adds other work: **Make a set**, **Change labels**, **Put stickers** (for example Arabic stickers on imported goods), **Put away** or **Other work**. Choose who does it, the day, and whether it is urgent.
- Staff press **Start**, do the work, and press **Finish**. A pick task closes when the pick list is finished.

Staff who may not plan tasks see their own tasks and the ones not given to anybody.

**Bin groups:** press **Bin groups** and tick the groups each person picks from, for example only zone A. They then see only the lines in those bins, so two people can pick one order together. Each one saves their part. The order can be finished when all parts are picked. Bins with no group are for everybody. The group of a bin is the zone you typed in **Make bins**, for example A. A bin added by its code alone has no group.

### Top up: fill the pick bins from reserve

A pick bin is the easy bin your staff pick from. The rest of the stock stays in reserve bins.

1. Open **Warehouse mode → Top up**. Choose the item and its pick bin, and type the **Least** and the **Most** it should hold.
2. When a pick bin falls below its least, it shows under **To bring now**, with how many to bring to reach the most.
3. Press **Make the tasks**. Staff scan the bin they take from, the item and the pick bin, then press **Finish**. The stock moves between the bins.

### Make a set

A set is several items sold as one item that you keep in stock, for example a gift box.

1. **Tasks → New task → Make a set**. Choose the item, the quantity, and the parts of one set.
2. The person who makes it sees which bin to take each part from. They can change the bin or the quantity, and choose the bin for the finished sets.
3. **Finish** takes the parts out of stock and puts the sets in, at the cost of the parts. It is saved as a [production order](/manager-guide/production-orders). Delete that production order to undo it.

Tick **Remember these parts for next time** to keep the parts. With **Ask for it by itself** on, picking an order that needs more sets than you have opens a task to make the rest.

### Kits: pick the parts

With **Tasks, top-up and sets** on, an order with a kit shows the parts of the kit on the pick list, each with its bin. The delivery note and the invoice still show the kit. Only whole kits can be delivered. Kits and sets with items that have lot numbers are not included yet: pick those by hand.

### Order planning: which place ships the order

Switch on **Order planning and figures**. In the warehouse settings, give each place its **emirate** and its number in your list, and switch off **Orders ship from here** for places that never send orders, such as a van.

**Warehouse mode → Order planning → Ship from** shows the orders that nobody is picking yet. For each one the app looks for:

1. a place that has everything,
2. then a place in the customer's emirate,
3. then the first place in your list.

Press **Use the suggested places** to move all of them, or choose another place on one order. The app never splits an order between two places. An order from an online store keeps the place that the store gave it.

### Orders that wait for stock

The tab **Waiting for stock** adds up what is missing in all open orders. It shows what is on its way, what is free in another place, and how many to buy. Check the supplier and the quantity, then press **Purchase order to …**.

### Drop-ship: the supplier sends it to your customer

This needs **Receipts add stock** and **Deliveries take stock out**.

1. On an order with missing items press **Send straight from the supplier**. Check the supplier, the quantities and the address, then press **Make the purchase order**. Your warehouse no longer picks these goods.
2. When the supplier has sent them, open the tab **Drop-ship** and press **The supplier sent it**. If only part was sent, change the quantity.
3. The app makes the receipt and the delivery note together, so your stock stays the same. Enter the supplier's invoice and make the sales invoice as usual.

Items with lot numbers cannot be sent this way.

### Warehouse figures

**Warehouse mode → Warehouse figures** has three tabs:

- **Figures**: orders sent, how much went out the first time, the time from order to delivery note, on time, stock accuracy from your counts, and stock that does not move. Each figure shows the period before next to it.
- **People**: orders, lines and units that each person picked and packed, with minutes per order. The clock starts when they open the work and stops at the last line they save. Staff who may not plan tasks see only their own work.
- **Forecast**: what you will need in the next 14 to 90 days, from your own sales. It shows how many days your stock lasts and how much to order, and makes the purchase order. It is an estimate, so check it before a holiday, a season or an offer.

### Transfers on the road

**Transfer** shows the goods on their way between your locations. Tap **Ship goods**, choose **From** and **To**, scan the items, and tap **Ship**. The goods leave the first location at once and wait in a location called **In transit** (Manager makes it for you). When the truck arrives, open the transfer and tap **Everything arrived** with the arrival date. If something is missing, receive it and record the shortage with a stock adjustment.

With the UAE pack on, a move into, out of or between VAT Designated Zones shows the VAT rule for that route, with the articles of the VAT law it comes from, and asks for the customs declaration number. Attach the customs papers to the transfer under **Papers**. The warning is a reminder: ask your tax adviser about your own case.

### Deliveries take stock out

The customer owns the goods once they are delivered, so the cost of those goods belongs to the delivery date. Switch on **Deliveries take stock out** and:

- each delivery note, from picking or made by hand, takes the goods out of stock and books the cost of sales on its date;
- the sales invoice books the sale and VAT, and does not take the stock again for what was already delivered to that customer (it matches its own order first, then the oldest delivery);
- if you invoice first and deliver later, the stock leaves on the delivery date;
- delivery notes made before you switch it on stay as they were.

**Warehouse mode → Not invoiced** lists the delivery notes that are not fully invoiced yet. The tax invoice is due within 14 days of the delivery, so anything older shows **Over 14 days** in red.

### Customer returns

**Returns** lists what customers brought back in the last 90 days. Tap **Receive a return** and choose the customer.

- **From the invoice**: pick the invoice. Manager shows how many of each item can still come back (what was sold, less credit notes already made on that invoice).
- **Credit note made**: use this when the credit note was already made in Credit notes. Its goods came back with it; here you only say what happens to each one.
- **Not invoiced yet**: shows when deliveries take stock out. Pick the delivery note. The goods come back at the cost they left with, no credit note is made, and the invoice you make later counts only what the customer kept.

Scan the items or add them, then for each line choose a **Reason** (wrong item sent, arrived damaged, faulty, not needed, expired, other) and what happens to it:

- **Back to stock**: sellable again, into the location in **Back to**.
- **Damaged**: kept apart in a location "Returns - damaged", still at cost, until you decide.
- **Refurbish**: goes to "Returns - to refurbish". When it is fixed, transfer it back to a sales location.
- **Dispose**: written off now at cost with a stock adjustment.

If part of a line goes another way, tap **Split**. Tap **Receive**. From an invoice, Manager makes the tax credit note on the return date, at the invoice prices and VAT, naming the invoice and the reason. Add photos of the goods on the return page; they are kept with the credit note, or with the return when there is none. **Cancel this return** deletes its stock moves, and the credit note if the return made it.

### Movement log

**Log** shows every change in stock, newest first: documents saved, changed or deleted, and every move between bins, with the user, the time and the device (phone, tablet, computer or desktop app). Filter by dates, item or location. Moves made before the log started show as "before the log started".

### Work with no signal (offline mode)

For stores and cold rooms where the signal drops. It is a switch on each phone, off at first.

1. While there is a signal, open **Warehouse mode → Offline** and turn on **Offline mode on this phone**. Wait until you see **Last updated**.
2. Carry on working when the signal drops. You can receive orders, carry on pick lists and waves already started, ship and receive transfers, and fill in stock counts. Tiles that need a signal turn pale.
3. Each step is saved on the phone. A yellow bar shows how many are waiting to be sent.
4. When the signal is back, they are sent by themselves, in order. Each one is saved once, even if the signal drops halfway. **Send now** sends them at once.

If a step can't be saved, for example the order was deleted or a transfer is more than the stock at that location, the bar turns red. Open **Offline** to see the reason, then tap **Send again** or **Delete**. Look at it soon: until then the goods are not recorded.

The phone keeps orders, items and prices you may see for up to 7 days. Signing out removes them. Steps not sent yet stay on that phone until the same person signs in again, so use offline mode only on a phone you trust. Starting a new pick list or wave, customer returns, bins and posting a count need a signal.

### Put-away rules

Under each location with bins, open **Put-away rules by item group** and pick a bin for a group. When goods of that group arrive, Warehouse mode suggests that bin. An item's own default bin comes first.

### Bin limits and suggested put-away

Switch on **Bin limits and storage temperature** in the settings.

1. Under **Storage types**, tap **New type**. Give it a name (for example "Small shelf") and the limits you need: most pieces, most weight, most volume, one item only, and ambient, chilled or frozen. Leave a limit empty for no limit.
2. Under the location, tick the bins and tap **Bin limits**. Choose the type. Here you can also keep the bin for one item, or give it its own limits.
3. For chilled or frozen goods, open the item and set **Must be stored** in its warehouse details.

The bin list then shows the limits and how full each bin is. Weight and volume use the weight and size saved on the item. A star means some items in the bin have no weight or size, so they are not counted.

When goods arrive, Warehouse mode shows **Suggested bins** and spreads the goods over several bins if one is not enough. **Suggest and put away** under Stock in bins does the same for everything not yet placed: you see the plan first. Manager looks in this order:

1. a bin kept for the item
2. the item's default bin
3. a bin that already holds the item
4. the bin of its item group
5. an empty bin

A bin that is full, kept for another item, or has the wrong temperature is refused. A user who may set up bins can tick **Put it here anyway**. Stock counts are never refused, because they record what is really there.

## Who can do what

In **Settings → Users**, each user's **Permissions** has a **Warehouse (WMS)** part. The main actions:

- **Set up bins, zones and default bins**
- **Put away** (place "not yet placed" stock in bins)
- **Move stock between bins**
- **Print labels and shipping labels**
- **Hand over parcels and mark deliveries**: enough for a driver, who then sees no accounts
- **Plan warehouse tasks: give out work, bin groups, sets**

Each one is **As before**, **Allowed** or **Not allowed**. "As before" follows the older rights: set-up and labels follow **Items**, put away and move follow **Stock transfers**, deliveries follow **Delivery notes**, and planning tasks follows the right to change **Items**. So a storekeeper can put stock away without being allowed to move it around, or move stock without editing items. Owners and admins can always do everything.

## Tips

- Up to 5,000 bins in one step.
- Keep codes short: they are printed on labels and scanned.
