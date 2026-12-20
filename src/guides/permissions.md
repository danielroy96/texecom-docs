---
title: Gateway permissions
description: Choose what the dashboard may do. Everything that changes the panel is off until you turn it on in the service's settings.
section: User guide
order: 6
---

## Turn a feature on

The dashboard can always show the alarm. Everything that changes the panel has its own switch in the `gateway` section of `config/config.yml`, and they all start off.

1. Change the switch you want from `false` to `true`, such as `chime: true`. Leave the rest of the section as it is.
2. Restart the service:

   ```sh
   docker compose restart texecom
   ```

3. Wait for the dashboard to reconnect, then reload it.

Turn on only what you'll use. The switches apply to everyone who can sign in to the dashboard.

## Everyday controls

| Switch | Lets the dashboard |
|---|---|
| `control` | Arm, part arm and disarm areas, omit zones and put them back, and switch the panel's PC control outputs and control timers. Disarming and omitting need a panel user's code. |
| `reset` | Reset an area after an alarm, when a user is allowed to. |
| `clock` | Set the panel's clock to the service's time, while every area is disarmed. It also adds a **Set panel clock** button in Home Assistant. |
| `chime` | Turn chime on and off for each area, while every area is disarmed. |

## Features to turn on with care

| Switch | Lets the dashboard |
|---|---|
| `keypad` | Press keys on the panel's keypad, and show messages on it. Anyone signed in to the dashboard who knows a code can then do anything a keypad can, including the engineer menu. |
| `tests` | Run the panel's own bell, strobe, speaker and output tests. They need no code, and the bell is loud and heard outside. |
| `writes` | Change the panel's settings. Take a snapshot or a Wintex backup first. |
| `codes` | Set, change and clear users' codes. Needs `writes` too, and each change needs the code of a panel user with Setup Users. |
| `writes_unverified` | Change settings that haven't been checked on your model yet. Only for helping to check a model: leave it off. |

## Other gateway settings

- `home_assistant`: makes every change need a Home Assistant administrator's own sign-in. `url` is Home Assistant's address as the service reaches it. `users`, if set, lists the only Home Assistant users (names or user IDs) who may change the panel. Set this up in [Docker setup](/docker/#edit-the-settings).
- `keypad_names`: names for your wired keypads, in order, such as `[Hall, Garage]`. The panel doesn't store any.
- `tests_not_fitted`: sounders you don't have, so their tests aren't offered, such as `[strobe]`.
- `port`: the port the service's API listens on inside Docker, 8710. Keep it off your network.

The [service's configuration guide](https://github.com/danielroy96/texecom-service/blob/main/docs/configuration.md) has every setting.
