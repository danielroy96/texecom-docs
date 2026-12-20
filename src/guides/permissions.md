---
title: Gateway permissions
description: Choose which actions the dashboard can perform. Each switch controls a different capability in texecom-service.
section: User guide
order: 6
---

## Enable one capability

Edit the existing `gateway` block in `config/config.yml`. For example, to allow chime changes, change just `chime: false` to `chime: true`. Keep the existing port and protected ranges. Restart with `docker compose restart texecom` and wait for the panel to reconnect.

The gateway requires `GATEWAY_TOKEN` even for reading. These permissions apply to the gateway as a whole. Limit dashboard access to trusted admins and keep port 8710 private.

## Daily controls

- `control` enables full and part arming, disarming, zone omission and reinstatement, PC control outputs and control timers.
- `reset` allows a user reset when a disarmed area requests one.
- `clock` lets you synchronise the panel clock when all areas are disarmed. It also exposes a Home Assistant button.
- `chime` allows per-area chime changes while all areas are disarmed.

## Higher-impact actions

- `keypad` enables key presses and LCD messages. With the right code, a remote keypad can reach engineer menus even if direct settings writes are disabled.
- `tests` enables real bell, strobe, speaker and output tests. The panel test command runs without a user code.
- `writes` enables supported settings changes. Take a snapshot or Wintex backup first.
- `codes` also requires `writes` and an authorised panel user. It enables setting or clearing eligible user codes.
- `writes_unverified` is intended for developers validating model-specific settings maps. Leave it off.

Review the [full service configuration](https://github.com/danielroy96/texecom-service/blob/main/docs/configuration.md) before expanding access.
