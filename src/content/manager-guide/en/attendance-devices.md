---
title: Attendance devices
description: Connect ZKTeco and Hikvision attendance devices to MarkZone Manager over the internet, send employees to the device and see when it was last online.
section: payroll
order: 4
updated: 2026-12-17
---

Attendance devices send your staff's punches to MarkZone Manager over the internet. You don't need a computer at the shop. ZKTeco devices (UA300 Pro, Horus and others) and Hikvision terminals (MinMoe and others) are supported.

## Connect a ZKTeco device

1. Connect the device to the internet with a LAN cable or Wi-Fi.
2. In the side menu, open **Payroll**, then **Attendance devices**. The page shows the server address to use.
3. On the device, open **Menu → COMM → Cloud Server Setting**, and type that address as the **Server address**. Turn "Enable domain name" on if the device asks, and HTTPS and proxy off.
4. In the app, tap **Add device**. Choose the **Brand**, type the **Serial number**, a **Name** like "Main entrance" and the **Location**. You find it on the device under **Menu → System Info → Device Info → Serial Number**.
5. Tap **Save**. Within a minute the device shows **Online** and sends its punches.

## Connect a Hikvision terminal

1. Tap **Add device** and choose the brand Hikvision. Type a name and tap **Save**.
2. Open the device. It shows its own link.
3. Open the terminal's web page (its IP address in a browser), and go to the HTTP Listening settings. Type the **Destination (domain)**, the **port**, the **URL** and the **Protocol / format** the app shows.
4. On the terminal (or in Hik-Connect), set each person's Employee No. to their employee code in the app.

Hikvision punches arrive as they happen. Some models don't send punches made while the internet was down, so check after an outage.

## Send employees to a ZKTeco device

1. Open the device and tap **Send employees to the device**.
2. Tick the employees and tap **Send**. The app adds each employee's code and name to the device.
3. Enrol their fingerprints or faces on the device itself.

Codes must be numbers, up to 9 digits. The app tells you who was not sent.

## Device commands

Open a device to send it a command: **Sync time**, **Read people**, **Restart** or **Send records again** from a date. A command runs on the device's next connection, within a minute. **Recent commands** shows whether each one is **Waiting**, **Sent**, **Done** or **Failed**.

**People on the device** lists who is on it. **Remove from device** deletes a person and their fingerprints or face from it.

## Tips

- **Last seen** shows when the device last connected. **Not connected yet** means it has never reached the app: check its internet and server address.
- **Disable device** stops it without deleting it. Deleting a device keeps its punches.
- See [Attendance](/manager-guide/attendance).
