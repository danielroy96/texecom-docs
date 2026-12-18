---
title: Docker setup
description: Run texecom-service and the dashboard together. This example keeps the gateway inside Docker and uses an HTTPS proxy on the host.
section: Setup
order: 3
---

## Configure the service

Create a working directory on the Docker host and fetch the [service example](https://github.com/danielroy96/texecom-service/blob/main/config.example.yml).

```sh
mkdir -p texecom/config
cd texecom
curl -fsSL https://raw.githubusercontent.com/danielroy96/texecom-service/main/config.example.yml -o config/config.yml
```

Replace the **entire** `bridge` section in `config/config.yml`. Use the address you recorded during flashing. Port 10001 in the original file belongs to the raw TCP transport.

```yaml
bridge:
  transport: esphome_api
  host: texecom-bridge.local
  port: 6053
```

- Set `mqtt.host`, `mqtt.port` and `mqtt.username` to match your broker. Prefer TLS with `mqtt.tls: true` and the broker’s TLS port, typically 8883. Mount your CA certificate and set `mqtt.ca_file` for a private CA.
- List your area numbers under `areas`. Remove the example zone 9 override unless it matches your installation. Active zones are discovered automatically.
- Keep `data_dir: /data` for history. Set `panel_time_zone` to the panel's local time zone.
- Leave all gateway switches off. The sample `gateway.protected` ranges are specific to the Elite 64 V6.06.02. Verify them against your model before connecting.

## Store the secrets

Create a private `.env` beside the Compose file. Replace every example value. Use `openssl rand -hex 32` for the gateway token and reuse the ESPHome API key from `secrets.yaml`. Keep this file out of source control.

```dotenv
UDL_PASSWORD='your-panel-udl-password'
MQTT_PASSWORD='your-broker-password'
ESPHOME_API_KEY='your-base64-key'
GATEWAY_TOKEN='your-generated-token'
HA_PUBLIC_URL=https://ha.example.com
HA_INTERNAL_URL=http://homeassistant.local:8123
```

The browser uses the public URL and the container uses the internal URL. Both must reach the same Home Assistant instance. Use HTTPS for the internal connection when available.

## Start both containers

Save [compose.yaml](/compose.yaml) beside `.env`. The service reads `config/config.yml` as an unprivileged user, so make sure the mounted file is readable inside the container.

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

```sh
chmod 600 .env
docker compose config --quiet
docker compose up -d
docker compose logs --tail 60 texecom
curl -fsS http://127.0.0.1:8080/healthz
```

Check the service logs for bridge or broker errors. The health endpoint confirms the web server is responding. Verify panel data separately in [Home Assistant](/home-assistant/).

## Update without losing history

Back up the configuration, secrets and named volume securely. The `main` tags follow published builds. Pin each image to its own `sha-<commit>` tag for reproducible deployments. For a rolling tag, run `docker compose pull` followed by `docker compose up -d`. Avoid `down -v` because it deletes the history volume.
