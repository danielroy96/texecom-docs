---
title: Home Assistant
description: Configure HTTPS and admin sign-in, then verify MQTT discovery independently of the dashboard.
section: Setup
order: 4
---

## Put HTTPS in front of the dashboard

Point a private hostname such as `alarm.example.com` at the Docker host using local DNS. Configure your host’s reverse proxy with a trusted certificate and forward requests to `http://127.0.0.1:8080`. Preserve the original host and scheme. If the proxy runs inside Compose, join it to the same network and use `http://dashboard:8080` instead.

## Allow the browser origin

In Home Assistant, add the dashboard origin to the allowed origins list. Use the exact scheme, hostname and non-default port, without a path. If you manage HTTP through YAML, merge this into the existing `http` section of `configuration.yaml`, validate the configuration and restart Home Assistant.

```yaml
http:
  cors_allowed_origins:
    - https://alarm.example.com
```

See the [Home Assistant HTTP integration](https://www.home-assistant.io/integrations/http/) for the origin rules.

## Sign in

Open the private dashboard address and sign in through Home Assistant with an administrator account. The dashboard server checks the signed-in user through Home Assistant’s WebSocket API. The gateway token stays on the server.

By default every Home Assistant admin can sign in. To restrict access, add `NUXT_ALLOWED_USERS` under the dashboard’s `environment` with a comma-separated list of admin IDs or names. Run `docker compose up -d` after editing Compose. Access checks can be cached for five minutes.

## Verify both paths

Find the alarm under **Settings → Devices & services → MQTT**. Expect an alarm entity for each configured area, sensors for zones in use and panel conditions such as power or faults. With the system disarmed, open a normal entry door and compare the zone in Home Assistant with **Overview**. Close it and verify both update.

> MQTT controls are separate from dashboard permissions. The service accepts an arm-away command for configured areas even when `gateway.control` is off. Restrict broker access and who can publish commands. The example omits `ALARM_CODE`, so Home Assistant disarming is unavailable.

If you enable Home Assistant disarming, use MQTT over TLS. The service checks the supplied code against `ALARM_CODE` in its environment. The dashboard checks disarming against panel users instead.
