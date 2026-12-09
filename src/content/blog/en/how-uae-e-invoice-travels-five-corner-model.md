---
title: "How a UAE E-Invoice Travels: The 5-Corner Model"
description: "Follow one invoice through the UAE five-corner e-invoicing model: supplier, two providers, buyer and the tax authority. Simple, step by step."
date: 2026-12-09
category: e-invoicing-in-emirates
product: markzone-manager
coverAlt: "Diagram of an invoice moving between a supplier, two service providers, a buyer and the tax authority"
faq:
  - q: "Do I connect to the Federal Tax Authority myself?"
    a: "No. Your Accredited Service Provider reports the tax data for you. EmaraTax is not used to exchange e-invoices."
  - q: "What if my invoice has a mistake?"
    a: "You correct it with a credit note. There is no cancelling of an e-invoice."
  - q: "Do my buyer and I need the same provider?"
    a: "No. Each business uses one provider for both sending and receiving. The two providers then talk to each other."
---

**Quick answer:** an e-invoice does not go straight from you to your customer. It passes through two service providers, and the tax authority receives the tax data. That is the "five-corner" model.

Here is one invoice's journey. The two businesses are made up, to show the steps.

## The five corners

- **Corner 1:** the supplier, who sells something.
- **Corner 2:** the supplier's service provider (ASP).
- **Corner 3:** the buyer's service provider.
- **Corner 4:** the buyer.
- **Corner 5:** the reporting point, where tax data reaches the Federal Tax Authority (FTA).

## Step 1: the supplier creates the invoice data

Salma's Trading sells printer paper to Gulf Café. Her accounting software creates the invoice as structured data, not a picture of an invoice. A PDF, a scan or an email attachment does not count as an e-invoice.

## Step 2: her provider checks and converts it

Salma's provider (Corner 2) checks every field against the UAE data dictionary. It then converts the invoice into the UAE's XML format, called PINT-AE. This is the Peppol standard, adapted for the UAE.

## Step 3: it travels to the buyer's provider

The invoice moves over the Peppol network to Gulf Café's provider (Corner 3). At the same time, Salma's provider reports the tax data to the FTA.

## Step 4: the buyer's provider checks it

Corner 3 validates the invoice and sends back a status message. Think of it as a registered-mail receipt. *(That is our analogy, not an official term.)*

## Step 5: delivered, or sent back

- **If it passes:** Corner 3 reports its own tax data to the FTA and delivers the invoice to Gulf Café.
- **If it fails:** Corner 3 sends a negative status to Corner 2 and to the FTA. No tax data is reported for that invoice. Salma's team fixes the problem and sends again.

If one corner is down for a while, providers hold the data and send it once the other side is reachable.

## Four facts that save confusion

- **You never deal with the Peppol Authority.** Your provider does.
- **One provider does both jobs.** Each business uses the same provider for sending and receiving.
- **Your ID is built from your tax number.** The e-invoicing ID (TIN) is the first 10 digits of the 15-digit TRN, and the Peppol address starts with 0235 followed by the TIN.
- **Mistakes are fixed with a credit note.** Partial credit notes are allowed.

## Why "decentralised"?

The Ministry of Finance calls it a Decentralised Continuous Transaction Control and Exchange model. In plain words: invoices travel between providers, rather than through one government inbox, while the tax data is reported to the FTA at the same time. The Ministry lists its aims as less paper, lower costs, faster payments and less VAT leakage.

## Where MarkZone Manager fits

Your accounting app is Corner 1: it creates the invoice data and hands it to your provider. MarkZone Manager supports UAE e-invoicing (PINT-AE) through an accredited service provider, so invoices are sent from the app, their status is tracked and supplier e-invoices can be received. [Message us on WhatsApp](https://wa.me/971506552181) to see it working, or read [the full timeline](/blog/uae-e-invoicing-timeline-every-date).

## Sources

- [Ministry of Finance: UAE e-invoicing and the DCTCE model](https://mof.gov.ae/en/about-us/initiatives/einvoicing/)
- [Federal Tax Authority: UAE e-invoicing](https://tax.gov.ae/en/content/uae.einvoicing.aspx)
- [Ministry of Finance: Electronic Invoicing Guidelines, version 2.1](https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf)

*General information only. Please confirm your case with your accountant or the Federal Tax Authority.*
