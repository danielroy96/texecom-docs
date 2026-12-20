---
title: Installation
description: Check your panel is supported, gather what you need and see how the pieces fit together.
section: Setup
order: 1
---

## How it fits together

Four pieces work together. Only the service talks to the panel.

1. **An ESP32 bridge** plugs into one of the panel's COM ports. It passes the panel's serial line over your Wi-Fi, encrypted.
2. **texecom-service** runs in Docker. It's the only thing connected to the panel. It sends the alarm to Home Assistant over MQTT, and gives the dashboard a private API.
3. **Home Assistant** shows the alarm, and is how you sign in to the dashboard.
4. **The dashboard** runs in Docker beside the service. You open it in a browser.

## What you need

- **A Texecom Premier Elite panel** with a free COM port, and the engineer code to reach its engineer menu.
- **The parts for the [ESP32 bridge](/bridge/)**: an ESP32, a buck converter and three resistors. If your bridge already runs the project's firmware, go straight to [Docker setup](/docker/).
- **A computer that's always on** and runs Docker with Compose, such as a small server or a NAS.
- **An MQTT broker**, such as the Mosquitto add-on in Home Assistant, with a user and password for the service.
- **Home Assistant**, with the MQTT integration set up, and an administrator account.
- **A private web address for the dashboard** with an HTTPS certificate, such as `alarm.example.com` on your home network.

> This is an independent DIY project for your own alarm, not made or supported by Texecom. It isn't suitable for a monitored or insurance-graded system. If an installer maintains your alarm, ask them first. Keep a way to use the alarm without this software.

## Check your panel

At the keypad, in the engineer menu, open **Engineer Utils → System Tests → View Version Number**. Note the model and the firmware version.

| Panel | Firmware | Live status and Home Assistant | Settings in the dashboard |
|---|---|---|---|
| Elite 64 | V6.06 | Yes | Read and change. Checked on a real panel. |
| Elite 64 | Other versions | Yes | Read only |
| Elite 12, 24, 48, 88, 168 and 640 | V6.06 | Yes | Read. Changing them needs `writes_unverified`, as they haven't been checked on a real panel yet. |
| Other Premier Elite panels | | Should work | Not yet |

The service makes settings read only by itself where they aren't supported. The [service's panel list](https://github.com/danielroy96/texecom-service#which-panels) has the latest.

## Steps

1. [Build and fit the ESP32 bridge](/bridge/), and set up the panel's COM port.
2. [Run the service and the dashboard](/docker/) with Docker Compose.
3. [Set up Home Assistant](/home-assistant/): HTTPS, sign-in and checking the alarm appears.
4. [Turn on the dashboard features](/permissions/) you want, one at a time.

To try the dashboard without an alarm, run it against the simulated panel: see the [development guide](https://github.com/danielroy96/texecom-dashboard/blob/main/docs/development.md).
