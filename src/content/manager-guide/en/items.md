---
title: Items
description: Set up products and services in MarkZone Manager as stock items, services or kits, with prices, VAT codes, costing method, markup and serial numbers.
section: inventory
order: 1
updated: 2026-12-19
---

Items are the products and services you buy and sell. Picking an item on a quote, invoice or order fills in its description, price, account and VAT for you.

## Add an item

1. In the side menu, open **Inventory**, then **Items**.
2. Tap **New item**.
3. Choose the **Item type** (see below).
4. Fill in the **Code**, **Name**, **Name (Arabic)** and **Unit** (for example pcs, box, hour).
5. Enter the **Sales price** and **Purchase price**, and check the **Sales tax code** and **Purchase tax code**.
6. Tap **Save**.

## Item types

| Type | Use it for | What happens |
|---|---|---|
| Stock item (tracked quantity) | Goods you keep in stock | Quantity and cost are tracked. Purchases go to Inventory on hand; sales record the cost of goods sold |
| Service / non-stock item | Services, or goods you do not count | No quantity is tracked. Purchases go to the **Expense account** |
| Kit (bundle of stock items) | A set sold as one line, such as a gift box | Selling the kit takes its **Components** out of stock at their cost. Tap **Add component** for each part |

## Other fields

| Field | What it does |
|---|---|
| Income account / Expense account | Where the sale or purchase is recorded |
| Costing method | **Weighted average**, **FIFO (first in, first out)** or **Fixed cost**. Changing it revalues all past movements of the item |
| Markup | Sales price = purchase price + markup, as a **Percent of cost** or a **Fixed amount**. It updates when you change either |
| Group | Puts the item in an item group, for filters and reports |
| Track serial numbers | Asks for a serial number for each unit bought and sold |
| Weight per unit (kg) | Shows the total weight on documents |
| Inactive | Hides the item from lists without deleting its history |

## Units of measure (carton and piece)

For a stock item you can add bigger units, such as a carton of 24.

1. Open the item. Under **Units of measure**, tap **Add unit**.
2. Enter the **Unit** name (for example Carton), its Arabic name, and its **Size**: how many base units it holds (for example 24).
3. Optionally enter a **Sales price**, **Purchase price** and **Barcode** for the unit. With no price, the base price × size is used.
4. Tap **Save**.

On an invoice or order, choose the item, then pick the unit under **Qty**. The line shows how many base units it is (for example "= 48 pcs"). Stock and cost are always kept in the base unit: buy 2 cartons of 24, sell 5 pieces, and 43 pieces are left.

A unit used on saved documents cannot be removed, renamed or resized.

## Groups, duplicates and changes

- **Item groups** on the item list adds, renames or removes groups.
- **Find & merge** finds items with the same name or code. Choose the one to keep; the others move into it with their documents, stock and prices. This cannot be undone.
- An item used on documents cannot be deleted. Make it **Inactive** instead.
- To change many items at once, for example prices, use **Batch update**.

## Tips

- Use the same item codes as your supplier or POS. It makes imports easier. See [POS sales import](/manager-guide/pos-import).
- Different prices for wholesale customers go in a price list, not a second item. See [Price lists](/manager-guide/price-lists).
