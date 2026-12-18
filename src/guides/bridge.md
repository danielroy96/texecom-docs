---
title: ESP32 bridge
description: Flash ESPHome, configure the panel’s COM port and collect the address and encryption key the service needs.
section: Setup
order: 2
---

## Prepare the hardware

The reference design uses a classic ESP32 development board, a 12 V to 5 V USB buck converter and two resistors for the serial voltage divider. Panel revisions vary.

> The enclosure contains mains wiring and a backup battery. Have a qualified installer isolate the supplies, fit the bridge and verify signal levels using the [wiring diagram and measurement checks](https://github.com/danielroy96/texecom-esp32/blob/main/docs/wiring.md). Direct connection of the panel’s TX signal can damage the ESP32.

## Flash over USB

With the board disconnected from the panel, install the firmware version tested by the bridge project. You’ll need Git and pipx.

```sh
git clone https://github.com/danielroy96/texecom-esp32.git
cd texecom-esp32
pipx install esphome==2026.11.2
cp secrets.example.yaml secrets.yaml
openssl rand -base64 32
```

Put the generated value in `api_encryption_key` in `secrets.yaml`. Replace the example Wi-Fi details and set unique fallback access point and OTA passwords. Store the key privately for [Docker setup](/docker/). Anyone with the key and network access can reach the panel’s serial interface.

```sh
esphome config texecom-bridge.yaml
esphome run texecom-bridge.yaml
```

Choose the USB device on the first run. Check the logs for a successful Wi-Fi connection and record the IP address. A DHCP reservation helps if the Docker host cannot resolve `texecom-bridge.local`.

## Configure the COM port

In **UDL/Digi Options → Com Port Setup**, select the connected port, usually COM1. Set its type to **0 · No Module Fitted**. Configure an alphanumeric UDL password and keep it separate from the ESPHome key and panel user codes.

The firmware sets 19200 baud, eight data bits, no parity and **two stop bits**. Leave those values intact. Once installed, the bridge should be reachable from the service on TCP 6053. Home Assistant receives alarm data through MQTT and does not need to pair directly with the ESP32.

See the [firmware notes](https://github.com/danielroy96/texecom-esp32/blob/main/docs/firmware.md) before upgrading ESPHome.
