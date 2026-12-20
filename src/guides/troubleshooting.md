---
title: Troubleshooting
description: Find out why the dashboard won't open, won't sign you in, has lost the panel or won't change a setting.
section: Support
order: 9
---

Run the commands here from the `texecom` folder on the Docker computer. Before you share a log with anyone, remove passwords, addresses and anything that shows when people are home.

## The dashboard won't open

```sh
docker compose ps
curl -fsS http://127.0.0.1:8080/healthz
docker compose logs --tail 80 dashboard texecom
```

- **`healthz` prints `ok`:** the dashboard is running, so the problem is in front of it. Check your local DNS points the dashboard's name at this computer, the certificate is valid, and the reverse proxy sends traffic to port 8080.
- **A container keeps restarting:** its log says why. For the service, it's usually `config/config.yml`: a typing mistake in the YAML (check the indentation), or a file the container can't read (`chmod 644 config/config.yml`).

## Sign-in fails or goes round in circles

- Check `HA_PUBLIC_URL` opens Home Assistant in your browser, and uses HTTPS if the dashboard does.
- Check the dashboard's exact address is in Home Assistant's **CORS allowed origins** ([Home Assistant](/home-assistant/#let-the-dashboard-sign-in)).
- Check the dashboard can reach `HA_INTERNAL_URL`. Inside a container, `localhost` means the container itself, so use the Home Assistant computer's IP address.
- Sign in with a Home Assistant administrator. If `NUXT_ALLOWED_USERS` is set, check the name is on it.
- After changing `.env` or `compose.yaml`, run `docker compose up -d`.

## Changes are refused with a sign-in message

The service checks every change with Home Assistant itself (`gateway.home_assistant`).

- **"The alarm service couldn't check your sign-in with Home Assistant":** the service can't reach `gateway.home_assistant.url`. Use an IP address that works from the Docker computer, and check the service's log.
- **"Home Assistant didn't accept your sign-in":** your sign-in has run out or been removed. Sign in again.
- **"Your Home Assistant user isn't one of those allowed to change the alarm":** add the person to `gateway.home_assistant.users`, then run `docker compose restart texecom`.
- **"The alarm service has paused sign-in checks":** several sign-ins were refused in a row. Wait, then try again.

## Both the dashboard and Home Assistant have lost the panel

- Check the bridge is on your Wi-Fi at the address in `bridge.host`: `nc -vz 192.168.1.50 6053`, with your bridge's address.
- Check `bridge.transport` is `esphome_api` and `ESPHOME_API_KEY` matches `api_encryption_key` in the bridge's `secrets.yaml`.
- Only one program can use the bridge at a time. Stop any second copy of the service, such as an old container or a test copy.
- If the bridge is online but the panel says nothing, check the COM port type and the wiring on the [ESP32 bridge](/bridge/) page, and the `UDL_PASSWORD`.

## Only one of them works

- **Home Assistant works, the dashboard doesn't:** check the dashboard and the service use the same `GATEWAY_TOKEN`, and `NUXT_GATEWAY_URL` is `http://texecom:8710`.
- **The dashboard works, Home Assistant doesn't:** check the MQTT address, user, password and TLS settings, and that `mqtt.discovery_prefix` matches Home Assistant's (normally `homeassistant`). Check the area is listed under `areas`. A zone's `entity_id` only takes effect when Home Assistant first creates it.

## A setting can't be changed

- Check [`writes`](/permissions/) is on, and every area is disarmed.
- Check [your panel](/installation/#check-your-panel) supports changing settings. On other firmware they're read only.
- Settings marked **Unconfirmed**, or **Not checked on this model**, are read only.
- If the dashboard says upload/download (UDL) is unavailable, someone has just used a keypad. Wait a minute and try again.

## History has gone

The service keeps its history in the `texecom-data` volume, at `data_dir: /data`. Check `data_dir` is still set. Running Compose from a different folder, or with a different project name, makes a new empty volume: run `docker volume ls` to find the old one. The panel itself can't bring back events it has overwritten.
