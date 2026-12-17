---
title: Field service
description: Plan maintenance visits, assign technicians and handle service requests with SLA timers in MarkZone Manager, with parts from stock and signed visit reports.
section: contracts
order: 6
updated: 2026-12-17
---

Field service is where the office plans visits to customers and handles their service requests. It is used mostly with maintenance contracts (AMC), but a visit can also be for a customer without a contract.

## Before you start

On the contract, open the **Service** tab:

1. Under **Covered equipment**, tap **Add equipment**. Type the **Equipment**, **Model**, **Serial no.**, **Location** and **Site**.
2. Under **Visits and response times (SLA)**, type **Planned visits a year**, for example 4 for every 3 months.
3. Type **Respond within (hours)** and **Fix within (hours)**.
4. Tap **Save visits and SLA**. The planned visits are made from the start date.

Give your technicians the technician role. In **Settings → Users & permissions**, open the user and tap **Make technician**. A technician sees only their own jobs, with no prices. See [Users and permissions](/manager-guide/users-and-permissions).

## Plan and assign visits

1. In the side menu, open **Contracts**, then **Field service**.
2. The **Calendar** tab shows the visits of the month. Use **Previous month**, **Next month** and **Today**.
3. To add a visit, tap **New visit** or tap a day on the calendar. Choose the **Customer**, the **Contract**, the **Visit date**, the **Technician** and the **Type**: **Planned visit** or **Call-out**. Add **Notes for the technician**.
4. The **Visits** tab lists them all. Visits with **Not assigned** need a technician.

## Visit statuses

| Status | Meaning |
|---|---|
| **Planned** | Made, no technician yet |
| **Assigned** | A technician has it |
| **In progress** | The technician started the visit |
| **Done** | Work finished and signed |
| **Closed** | Parts issued and billing done |
| **Cancelled** | Not going ahead |

## Service requests

Customers raise requests in the portal, or the office adds one with **New service request**. Choose the **Priority**: **Urgent**, **High**, **Normal** or **Low**. The SLA clock starts when the request is raised. "Respond" ends when the technician starts the visit, and "fix" when the visit is finished.

A request goes **Open**, **Assigned**, **In progress**, **Resolved** and **Closed**. Tap **Assign** to give it to a technician. Turn on **Show closed requests** to see old ones.

## Close a visit

After the technician finishes, open the visit and tap **Close and issue parts**:

- Parts covered by the contract leave stock at cost.
- Parts **Billed extra** and any **Labour charge (before VAT)** go on a draft sales invoice for you to check and post.

## Tips

- A contract **On hold** for unpaid invoices blocks new visits until it is paid.
- Work for a customer without a contract is billable.
- Print the **Visit report** from the visit, or send it on WhatsApp.
- See [My jobs](/manager-guide/my-jobs) for the technician's side.
