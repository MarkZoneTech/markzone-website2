---
title: Integrations
description: Connect your online shop, POS or other systems to MarkZone Manager with API keys, and get webhooks when documents change.
section: settings
order: 14
updated: 2026-12-17
---

Integrations let other systems, such as an online shop, a POS or a reporting tool, read and create documents in your business.

## API keys

1. In the side menu, open **Settings**, then **Integrations**.
2. Under **API keys**, type a **Name**, such as "Online shop".
3. Choose the **Access**: **Read only** or **Read and write**.
4. Tap **Create key**, then **Copy**.

Copy the key now: it is shown only once. Keep it secret, because anyone with it can use the business with your permissions. Each key works with the permissions of the user who created it.

The list shows when each key was **Last used**. Tap **Revoke** to stop a key at once.

## Webhooks

A webhook tells another system when a document is created, changed or deleted.

1. Under **Webhooks**, type the **Address (https)** of the other system.
2. Tap **Add webhook**. The webhook shows its **Signing secret**, with **Copy**.
3. Tap **Send test** to check it.

The other system can check the X-MarkZone-Signature header with the signing secret, to make sure the message came from MarkZone.

## Tips

- Give each system its own key, so you can revoke one without stopping the others.
- To talk to your books from an AI app, see [AI assistant](/manager-guide/ai).
