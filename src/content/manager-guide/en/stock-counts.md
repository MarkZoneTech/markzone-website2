---
title: Stock counts
description: Count your shelves in MarkZone Manager with a saved count sheet, see every difference and its value, and post one stock adjustment for all of them.
section: inventory
order: 5
updated: 2026-12-23
---

A stock count sheet lists your stock items with the quantity the system expects. You type in what you counted, and MarkZone Manager makes one stock adjustment for all the differences. The saved sheet is your count record, which the FTA can ask to see.

## Start a count

1. In the side menu, open **Inventory**, then **Stock counts**.
2. Check the **Count date**.
3. If you have more than one location, choose the **Location** you are counting.
4. To count part of your stock, choose an **Item group**. Otherwise all items are listed.
5. Tap **New count sheet**.

## Fill in what you counted

1. For each item, type the quantity you found in **Counted**.
   - **Difference** shows counted minus system, and **Value** shows it at average cost.
   - Lines with a difference turn yellow.
2. For each difference, choose a **Reason** (for example Damaged, Expired or Found) and add a **Note** if needed. With no reason, the line uses **Stock count difference**.
3. Items you leave empty are not counted and do not change.
4. **Fill empty with system qty** copies the system quantity into every empty line, so you only change the ones that differ.
5. Tap **Save** to keep the sheet as a draft and continue later.

## Post the count

1. Tap **Post count** and confirm.
2. MarkZone Manager takes the system quantity again at the count date, so documents entered while you counted are included.
3. It makes one **Stock adjustment** with every difference. Write-offs use average cost; write-ons are valued at average cost.
4. The sheet shows **Posted** with a link to the adjustment.

## With the warehouse add-on

When the warehouse add-on is on, the page has three tabs: **Counts**, **Count plans** and **Stock-take**.

- **What to count**: all items, one item group, items you choose, one bin, or the items that hold one lot. Small counts like these (cycle counts) let you check part of the stock often instead of everything once a year.
- **Blind count**: the people counting do not see the expected quantity, so they count what is really there. Owners, admins and users with full access still see it, compare and post.
- **Stock moved during the count**: if a sale, purchase or transfer for an item on the sheet is saved after the count started, the sheet shows a warning with a link to it, and Manager asks again before posting. Recount those items if they were counted before they moved.
- **Count plans**: a plan repeats a count, for example the fast movers every 7 days or one bin every month. When a plan is due, the dashboard shows it. **Start now** makes the count sheet and sets the next date. To get one plan each for fast, medium and slow items, use **Make count plans** in **Lots and stock age → Fast and slow movers**.
- **Stock-take**: a full count at the end of the year or period. Manager makes one sheet for each location with every stock item. Fill in each sheet, then **Post all sheets** on the stock-take page. If some lines are not counted, Manager asks whether to count them as 0.

## Tips

- To undo a posted count, delete its stock adjustment first, then you can delete or post the sheet again.
- A draft sheet can be deleted at any time.
