---
title: Docker setup
description: Set up the service, store its secrets and run it with the dashboard in Docker Compose.
section: Setup
order: 3
---

## Get the service's settings file

On the computer that will run Docker, make a folder for the alarm and download the service's example settings into it:

```sh
mkdir -p texecom/config
cd texecom
curl -fsSL https://raw.githubusercontent.com/danielroy96/texecom-service/main/config.example.yml -o config/config.yml
```

The rest of this guide runs from the `texecom` folder.

## Edit the settings

Open `config/config.yml`. Each setting has a comment saying what it does. Change these:

```yaml
bridge:
  transport: esphome_api
  host: 192.168.1.50 # the bridge's IP address
  port: 6053

mqtt:
  host: 192.168.1.10 # your MQTT broker
  port: 1883
  username: texecom # the broker user for the service

areas:
  - number: 1
    entity_id: alarm_control_panel.house_alarm

gateway:
  home_assistant:
    url: http://192.168.1.10:8123 # Home Assistant, as this computer reaches it
```

- **`bridge`:** replace the whole section with the one above. The example file's `tcp` and port 10001 are for a different kind of bridge. Use an IP address rather than `texecom-bridge.local`: names ending `.local` don't usually work inside a container.
- **`mqtt`:** your broker's address and the user you made for the service. If your broker uses TLS, add `tls: true` and use its TLS port, usually 8883. For a certificate from your own authority, put it in the `config` folder and add `ca_file: /config/ca.pem`.
- **`areas`:** one entry for each area you want in Home Assistant, by number (area A is 1). `entity_id` is optional.
- **`zones`:** delete the example zone 9, or change it to match one of yours. Zones in use appear by themselves, with the names from the panel. Add a zone here only to change its name or icon in Home Assistant.
- **`panel_time_zone`:** the time zone the panel's clock is set to, such as `Europe/London`.
- **`data_dir`:** keep `/data`. That's where the service keeps the event log archive, settings snapshots and its record of changes.
- **`gateway`:** keep every switch `false` for now. [Gateway permissions](/permissions/) explains each one. Uncomment `home_assistant` and set its `url`, as above. Then every change to the panel needs a Home Assistant administrator's own sign-in, not just the dashboard's token.
- **`gateway.protected`:** these ranges are for an Elite 64 on V6.06.02. On another model, check them against the [service's configuration guide](https://github.com/danielroy96/texecom-service/blob/main/docs/configuration.md) before you turn on any writes.

## Store the secrets

Passwords and keys go in a file called `.env` in the `texecom` folder, never in `config.yml`. Make a token for the dashboard to use with the service:

```sh
openssl rand -hex 32
```

Then create `.env` with your own values:

```dotenv
UDL_PASSWORD='the UDL password you set on the panel'
MQTT_PASSWORD='the broker password for the service'
ESPHOME_API_KEY='the api_encryption_key from secrets.yaml'
GATEWAY_TOKEN='the token openssl printed'
HA_PUBLIC_URL=https://ha.example.com
HA_INTERNAL_URL=http://192.168.1.10:8123
```

- `HA_PUBLIC_URL` is Home Assistant's address as your browser opens it. If the dashboard uses HTTPS, this must too.
- `HA_INTERNAL_URL` is Home Assistant's address as this computer reaches it. It's usually the same as `gateway.home_assistant.url`.

Both must lead to the same Home Assistant. Keep `.env` private and out of any Git repository:

```sh
chmod 600 .env
```

## Start the service and the dashboard

Download [compose.yaml](/compose.yaml) into the `texecom` folder. It holds:

```yaml
services:
  texecom:
    image: ghcr.io/danielroy96/texecom-service:main
    restart: unless-stopped
    volumes:
      - ./config:/config:ro
      - texecom-data:/data
    environment:
      UDL_PASSWORD: ${UDL_PASSWORD:?required}
      MQTT_PASSWORD: ${MQTT_PASSWORD:?required}
      ESPHOME_API_KEY: ${ESPHOME_API_KEY:?required}
      GATEWAY_TOKEN: ${GATEWAY_TOKEN:?required}
  dashboard:
    image: ghcr.io/danielroy96/texecom-dashboard:main
    restart: unless-stopped
    ports:
      - "127.0.0.1:8080:8080"
    environment:
      NUXT_GATEWAY_URL: http://texecom:8710
      NUXT_GATEWAY_TOKEN: ${GATEWAY_TOKEN:?required}
      NUXT_PUBLIC_HA_URL: ${HA_PUBLIC_URL:?required}
      NUXT_HA_INTERNAL_URL: ${HA_INTERNAL_URL:?required}
volumes:
  texecom-data:
```

The service's API (port 8710) is only reachable inside Docker. The dashboard listens on port 8080 of this computer only, ready for the HTTPS proxy in [Home Assistant](/home-assistant/).

Check the file, then start both:

```sh
docker compose config --quiet
docker compose up -d
docker compose logs --tail 60 texecom
```

The service runs as an ordinary user, so `config/config.yml` must be readable by everyone: `chmod 644 config/config.yml` if not.

In the log, look for these lines:

- `gateway: changes need a Home Assistant admin's sign-in`: the Home Assistant check is on.
- `gateway listening`: the dashboard can reach the service.
- No repeated bridge or MQTT errors.

`ALARM_CODE not set` is expected: it means Home Assistant can't disarm the alarm (see [Home Assistant](/home-assistant/#check-the-alarm-in-home-assistant)). Without TLS for MQTT you'll also see a warning about it.

Check the dashboard is running. This prints `ok`:

```sh
curl -fsS http://127.0.0.1:8080/healthz
```

## Update

Back up the `texecom` folder (with `.env`) and the `texecom-data` volume first. Then:

```sh
docker compose pull
docker compose up -d
```

The `main` tags always follow the latest build. To stay on one version, change each image's `:main` to a `:sha-<commit>` tag, and update the service before the dashboard.

Never run `docker compose down -v`: it deletes the `texecom-data` volume, and with it the event history the panel no longer holds.
