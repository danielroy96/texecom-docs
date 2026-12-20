---
title: Troubleshooting
description: Use the symptoms to isolate problems with the dashboard, Home Assistant, MQTT or the panel connection.
section: Support
order: 9
---

## Dashboard unavailable

On the Docker host run these checks from your Compose directory.

```sh
docker compose ps
curl -fsS http://127.0.0.1:8080/healthz
docker compose logs --tail 80 dashboard texecom
```

If the health check succeeds, check private DNS, the TLS certificate and the reverse proxy upstream. If the container keeps restarting, check the mounted file path, permissions and YAML indentation. Redact secrets, panel details and activity before sharing any logs.

## Sign-in loops or access denied

Check that `NUXT_PUBLIC_HA_URL` opens in the browser and that the exact dashboard origin is allowed in Home Assistant. The dashboard container must also reach `NUXT_HA_INTERNAL_URL`. Inside the container, localhost points to the dashboard itself. Verify admin rights and the optional allowlist. Apply environment changes with `docker compose up -d`.

## Both views are offline

Check the ESP32’s IP address and Wi-Fi connection. Confirm `esphome_api`, port 6053 and the same encryption key at both ends. Only one client can own the serial line. Stop competing service instances. If the bridge connects but the panel is silent, verify the COM port selection and [serial settings](/bridge/).

## Only one view works

- **Home Assistant works** — Check that both containers use the same gateway token and that `NUXT_GATEWAY_URL` points to `http://texecom:8710` on the Compose network.
- **Dashboard works** — Check the MQTT broker credentials, TLS settings and discovery prefix. Confirm the area number is configured. Zone entity ID overrides apply when Home Assistant first creates the entity.

## Settings unavailable or read-only

Check the UDL password, [model and firmware support](/installation/) and the relevant [gateway switch](/permissions/). Wait for physical keypad activity to finish and make sure all areas are disarmed. Protected and unconfirmed fields can remain locked even when writes are enabled.

## History disappeared

Check `data_dir: /data` and the volume mounted at that path. A different Compose project name can select a new volume. Locate the original volume before making changes. The panel alone cannot recover overwritten events.
