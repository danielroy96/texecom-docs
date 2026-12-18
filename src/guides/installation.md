---
title: Installation
description: Check your Premier Elite model and plan the connections between the panel, ESP32, Docker host and Home Assistant.
section: Setup
order: 1
---

## What you need

- A Premier Elite panel with a free COM port, engineer access and a UDL password. UDL is the connection Wintex uses for panel programming.
- A [compatible ESP32 bridge](/bridge/) within Wi-Fi range. If yours is already running the project's firmware, go straight to [Docker setup](/docker/).
- A host running Docker Compose, an MQTT broker such as Mosquitto and a Home Assistant instance with MQTT discovery enabled.
- A Home Assistant administrator account and a private HTTPS address for the dashboard.

> This independent DIY project is for your own alarm. The bridge is unsuitable for monitored or insurance-graded installations. Consult your installer before modifying a maintained system.

## Check panel support

On the keypad, open **Engineer Utils → System Tests → View Version Number**. Record the exact model and firmware before you configure the service.

- **Elite 64, V6.06** — Live status and settings have been tested on hardware. You can enable writes for verified fields.
- **Elite 64, other firmware** — Live status is supported. Keep settings read-only.
- **Elite 12, 24, 48, 88, 168 and 640, V6.06** — Live status is supported. The settings maps come from Wintex and firmware analysis. Leave `writes_unverified` off for normal use.
- **Other Premier Elite combinations** — Live status may work. Settings support is unconfirmed.

Check the [service compatibility list](https://github.com/danielroy96/texecom-service#which-panels) for updates. To explore without hardware, use the [simulated panel development instructions](https://github.com/danielroy96/texecom-dashboard/blob/main/docs/development.md).

## Installation order

1. [Prepare the bridge](/bridge/). The ESP32 forwards serial data over the encrypted ESPHome API.
2. [Start the containers](/docker/). Only the service talks to the panel. It publishes events to MQTT and gives the dashboard a private HTTP API.
3. [Set up sign-in](/home-assistant/). Verify that a door opening appears in both the browser and Home Assistant before enabling dashboard controls.

Cloudflare Pages hosts this documentation. Keep your dashboard, gateway and broker on your LAN or VPN.
