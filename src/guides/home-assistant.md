---
title: Home Assistant
description: Give the dashboard an HTTPS address, let it sign in with Home Assistant and check the alarm appears in both.
section: Setup
order: 4
---

## Give the dashboard an HTTPS address

The dashboard signs you in with Home Assistant, which needs it on HTTPS.

1. Choose a private name for it, such as `alarm.example.com`, and point it at the Docker computer in your local DNS (your router, Pi-hole or AdGuard Home).
2. Set up a reverse proxy with a trusted certificate for that name, such as Caddy, Traefik or Nginx Proxy Manager. Send its traffic to `http://127.0.0.1:8080`, keeping the original host name and `https` scheme.
3. If the proxy runs in Docker itself, put it on the same Docker network as the dashboard and send its traffic to `http://dashboard:8080` instead.

Keep the dashboard on your home network, or reach it through a VPN. Don't put it on the open internet.

## Let the dashboard sign in

Home Assistant only accepts sign-ins from addresses it's been told about.

1. In Home Assistant, open **Settings → System → Network**.
2. Under **HTTP server**, add the dashboard's address to **CORS allowed origins**, such as `https://alarm.example.com`. Give the scheme and host name, and the port only if it isn't 443. No path or trailing slash.
3. Save. Home Assistant restarts, then asks you to confirm the change. Confirm within five minutes, or it goes back to the old settings.

On older versions of Home Assistant without this setting, add the address to `configuration.yaml` instead, check the configuration and restart:

```yaml
http:
  cors_allowed_origins:
    - https://alarm.example.com
```

## Sign in

Open the dashboard's address and sign in with a Home Assistant **administrator** account. Other accounts are turned away.

- Every Home Assistant administrator can use the dashboard. To allow only some of them, add `NUXT_ALLOWED_USERS` to the dashboard's `environment` in `compose.yaml`, listing Home Assistant user names or user IDs separated by commas. Then run `docker compose up -d`.
- With `gateway.home_assistant` set in the service, as in [Docker setup](/docker/), the service checks each change with Home Assistant too. To limit who may change the panel, list them under `gateway.home_assistant.users` and run `docker compose restart texecom`.
- The dashboard remembers each person's access for up to five minutes, so a change to who's allowed can take that long.
- **Sign out** is in the menu under your name. To sign someone out everywhere, remove the dashboard's sign-in in their Home Assistant profile, under **Security → Refresh tokens**.

## Check the alarm in Home Assistant

In Home Assistant, open **Settings → Devices & services → MQTT**. The alarm appears by itself, with:

- an alarm panel for each area in `areas`
- a sensor for each zone in use, with its tamper and fault
- the panel's power, its faults and its event log

To check everything works end to end: with the alarm disarmed, open a door that has a contact. The zone should show open in both Home Assistant and the dashboard's **Overview**. Close it, and both should show it closed.

> Home Assistant can arm the alarm whatever the dashboard's settings: the service takes its arm command for every area in `areas`. Only let people you trust control Home Assistant, and only let the service and Home Assistant use the MQTT broker.

Home Assistant can't disarm the alarm until you give the service a code to use. To allow it, add `ALARM_CODE` (a panel user's code) to the service's `environment` and `.env`, and use MQTT over TLS so the code is never sent in plain text. Home Assistant then asks for that code to disarm. The dashboard doesn't use `ALARM_CODE`: it checks the code you type against the panel's own users.
