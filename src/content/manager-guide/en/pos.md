---
title: POS connection
description: Connect your point of sale to MarkZone Manager. Link branches, payments and items once, then check that every day's sales, VAT and money match.
section: sales
order: 12
updated: 2026-12-22
---

The **POS connection** page books the sales of your point of sale (POS) in MarkZone Manager and shows you that the totals match. It is in the side menu under **Sales**, and shows only when the POS module is switched on for your business.

If you use Loyverse, connect your account and the sales arrive by themselves. For another POS, use **POS sales import** to bring sales in from Excel.

## Connect Loyverse

1. Open **POS connection** and tap **Set up Loyverse**.
2. In the **Setup** tab, find **Loyverse account** and choose **Who keeps the stock quantities**:
   - **Loyverse keeps its own**: MarkZone only reads and never changes anything in Loyverse.
   - **MarkZone sends them to Loyverse**: the quantity in MarkZone replaces the one in Loyverse after each change. Check your stock in MarkZone first.
3. Tap **Connect to Loyverse**. Sign in on the Loyverse page and allow the access. MarkZone never sees your Loyverse password.
4. You come back to MarkZone. Your branches and payment types show within a minute.

New sales arrive within about 5 minutes. MarkZone checks everything again every night, so a missed sale is found.

To stop, tap **Disconnect**. What is already booked stays, and you can connect the same account again.

## Set it up

Open the **Setup** tab. The box at the top lists what is still missing.

1. **Customer for walk-in sales**: used when a receipt has no linked customer, for example "Cash customer".
2. **How to book sales**: one summary per branch and day, or one invoice per receipt. With the daily summary, a linked customer with a TRN still gets their own invoice.
3. **Ignore receipts before**: the first day to book. Older receipts are left out. Some Loyverse plans share only about the last 30 days; the page then shows from which date the sales are there. Use **POS sales import** for earlier ones.
4. **Accounts**: where discounts, tips, and cash paid in and out of the drawer go.
5. Tap **Save**.
6. **Branches**: choose the stock location of each POS branch.
7. **Payment types**: choose the bank or cash account that receives the money.
8. **Items**: an item links by itself when its POS SKU equals the item code here. Link the others once.
9. **Customers**: needed only for customers who want their own invoice or statement.

Branches, payment types, items and customers save as soon as you choose them. The change applies to receipts that are not booked yet.

## Receipts

Each receipt has a status:

| Status | What it means |
|---|---|
| Waiting | Not processed yet. With the daily summary, today's sales wait until tomorrow |
| Posted | Booked in MarkZone Manager |
| On hold | Something is missing. The reason shows next to it |
| Error | It could not be booked. The reason shows next to it |
| Cancelled | Cancelled in the POS after it was booked. MarkZone booked the opposite, nothing is deleted |
| Not needed | Not booked, for example cancelled in the POS before it was booked |

Tap a receipt number to see its items, payments and the documents it made. Fix the reason, then tap **Try again**, or **Process now** for all of them.

## Compare totals

For each branch and day you see sales, VAT and money in the POS next to what MarkZone booked. **Matches** means there is no difference. Receipts still waiting are shown apart and are not in the totals.

## Shifts

Each closed shift shows the cash the POS expected and the cash counted. The difference goes to the cash over / short account.

## Common reasons for a hold

| Reason | What to do |
|---|---|
| Item not linked | Link the item in **Setup** |
| Payment type not linked | Choose its bank or cash account in **Setup** |
| Branch not linked | Choose its location in **Setup** |
| VAT rate is not 5% or 0% | Correct the tax in your POS for the next sales, and ask your accountant how to book this one |
| No VAT on an item | Correct it in the POS, or choose a tax code for lines without VAT in **Setup** |

## Messages about the connection

| Message | What to do |
|---|---|
| The Loyverse plan of this shop has expired | Renew it in Loyverse. Sales come back by themselves within 6 hours |
| Loyverse no longer accepts the connection | Tap **Connect again** in **Setup** |
| Loyverse has not given the access this needs | Tap **Connect again** and allow the access |
| The account uses another currency | Connect a Loyverse account with the same currency as your business |

## Tips

- Look at **Compare totals** once a day.
- To stop booking for a while, tap **Pause** in **Setup**. Tap **Resume** to continue.
- Only users with the **POS connection** permission can change the setup.
