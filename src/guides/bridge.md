---
title: ESP32 bridge
description: Build the bridge, flash it, wire it to the panel's COM port and set the panel up to talk to it.
section: Setup
order: 2
---

## What you need

- **An ESP32 with three UARTs.** A classic ESP32 such as an ESP32-WROOM-32 DevKitC. The 32U version takes an external antenna, which helps inside a metal panel box.
- **A 12V to 5V buck converter with a USB output.** One that takes 9–36V in is fine. Check that it starts the ESP32 before you wire it to the panel.
- **Two resistors** to bring the panel's 5V signal down to the 3.3V the ESP32 takes: **5.6kΩ** and **10kΩ**.
- **A 1kΩ resistor** for the ESP32's transmit line. Anything from 220Ω to 1kΩ works. It's optional, but it protects both ends from a wiring mistake.
- **A lead for the COM port header.** The pin spacing is usually 2.54mm, but check yours.
- **A computer with Git and [pipx](https://pipx.pypa.io/)**, and a USB cable for the first flash.

## Flash the ESP32

Do this at your desk, with the ESP32 on USB and nowhere near the panel.

```sh
git clone https://github.com/danielroy96/texecom-esp32.git
cd texecom-esp32
pipx install esphome==2026.11.2
cp secrets.example.yaml secrets.yaml
openssl rand -base64 32
```

Open `secrets.yaml` and fill it in:

- `wifi_ssid` and `wifi_password`: your Wi-Fi.
- `api_encryption_key`: the value `openssl` printed. Keep a copy: the service needs it in [Docker setup](/docker/). Anyone with this key and access to your network can talk to the panel.
- `fallback_ap_password` and `ota_password`: two new passwords of your own.

Then check the file and flash:

```sh
esphome config texecom-bridge.yaml
esphome run texecom-bridge.yaml
```

Choose the USB port when asked. Later updates go over Wi-Fi. When the logs show the ESP32 has joined your Wi-Fi, note its IP address and give it a fixed address (a DHCP reservation) in your router. The service finds it by that address.

Use the ESPHome version above. The bridge relies on an ESPHome feature that may change between releases, so read the [firmware notes](https://github.com/danielroy96/texecom-esp32/blob/main/docs/firmware.md#updating-esphome) before you upgrade it.

## Set up the panel

At the keypad, enter the engineer menu. Stay in it until the lid is back on, or opening the lid sets off the tamper alarm.

1. In **UDL/Digi Options → Com Port Setup**, pick a free COM port (usually COM1) and set its type to **0 · No Module Fitted**. The panel then talks UDL, the language Wintex uses, and Connect on that port.
2. Set a **UDL password** of letters and digits. The service signs in to the panel with it. Use a new one, not the ESPHome key or anyone's user code.
3. Note the model and firmware version, from **Engineer Utils → System Tests → View Version Number**, to check against the [supported panels](/installation/#check-your-panel).

## Wire it to the COM port

Open the panel, then turn off its mains supply at the switch (the fused spur) and unplug the backup battery. Both must be off before you touch the COM header: the battery keeps the panel running without mains.

The COM port has five pins:

| Pin | What it is | Connect to |
|---|---|---|
| 1 | 12V (13–14V, the battery charging voltage) | Buck converter IN+. **Never connect it to an ESP32 pin, and never short it.** |
| 2 | Not used | Nothing |
| 3 | Ground | Buck converter IN−, and ESP32 GND |
| 4 | Panel receive (RX) | ESP32 GPIO17, through the 1kΩ resistor |
| 5 | Panel transmit (TX), 5V | ESP32 GPIO16, through the 5.6kΩ and 10kΩ divider |

<figure class="diagram">
<svg viewBox="0 0 760 420" role="img" aria-labelledby="wiring-title wiring-desc" xmlns="http://www.w3.org/2000/svg">
<title id="wiring-title">Wiring the ESP32 to the panel's COM port</title>
<desc id="wiring-desc">Pin 1 (12V) goes to the buck converter's IN+. Pin 3 (ground) goes to the buck converter's IN− and to the ESP32's GND. The buck converter's USB output powers the ESP32 through its USB port. Pin 5 (the panel's transmit) goes through a 5.6kΩ resistor to ESP32 GPIO16, with a 10kΩ resistor from GPIO16 to ground. ESP32 GPIO17 goes through a 1kΩ resistor to pin 4 (the panel's receive).</desc>
<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arrowhead"/></marker></defs>
<rect class="part" x="20" y="40" width="160" height="280" rx="6"/>
<text class="title" x="100" y="28" text-anchor="middle">Panel COM port</text>
<g class="pin"><circle cx="180" cy="80" r="5"/><text x="34" y="85">1  12V</text></g>
<g class="pin muted"><circle cx="180" cy="130" r="5"/><text x="34" y="135">2  not used</text></g>
<g class="pin"><circle cx="180" cy="180" r="5"/><text x="34" y="185">3  Ground</text></g>
<g class="pin"><circle cx="180" cy="230" r="5"/><text x="34" y="235">4  RX</text></g>
<g class="pin"><circle cx="180" cy="280" r="5"/><text x="34" y="285">5  TX (5V)</text></g>
<rect class="part" x="300" y="50" width="220" height="74" rx="6"/>
<text class="title" x="418" y="82" text-anchor="middle">Buck converter</text>
<text class="note" x="418" y="102" text-anchor="middle">12V in, 5V USB out</text>
<text class="note" x="306" y="85">IN+</text>
<text class="note" x="306" y="110">IN−</text>
<rect class="part" x="600" y="40" width="140" height="280" rx="6"/>
<text class="title" x="670" y="28" text-anchor="middle">ESP32</text>
<g class="pin"><circle cx="600" cy="80" r="5"/><text x="614" y="85">USB</text></g>
<g class="pin"><circle cx="600" cy="180" r="5"/><text x="614" y="185">GND</text></g>
<g class="pin"><circle cx="600" cy="230" r="5"/><text x="614" y="235">GPIO17 (TX)</text></g>
<g class="pin"><circle cx="600" cy="280" r="5"/><text x="614" y="285">GPIO16 (RX)</text></g>
<path class="wire power" d="M185 80H300"/>
<text class="label power" x="200" y="72">12V</text>
<path class="wire ground" d="M185 180H595M260 180V105H300"/>
<circle class="dot ground" cx="260" cy="180" r="4"/>
<text class="label" x="196" y="172">Ground</text>
<path class="wire usb" d="M520 80H595"/>
<text class="label" x="526" y="72">USB</text>
<path class="wire data" d="M185 280H225M285 280H595" marker-end="url(#arrow)"/>
<rect class="resistor" x="225" y="270" width="60" height="20" rx="3"/>
<text class="label" x="255" y="308" text-anchor="middle">5.6kΩ</text>
<circle class="dot data" cx="420" cy="280" r="4"/>
<path class="wire data" d="M420 280V320M420 370V392"/>
<rect class="resistor" x="410" y="320" width="20" height="50" rx="3"/>
<text class="label" x="440" y="350">10kΩ</text>
<path class="wire ground" d="M402 392H438M408 400H432M414 408H426"/>
<text class="label" x="446" y="404">Ground</text>
<text class="label data" x="500" y="272">about 3V</text>
<path class="wire data" d="M595 230H520M460 230H185" marker-end="url(#arrow)"/>
<rect class="resistor" x="460" y="220" width="60" height="20" rx="3"/>
<text class="label" x="490" y="212" text-anchor="middle">1kΩ</text>
</svg>
<figcaption><span class="scroll-hint">Scroll sideways to see the whole diagram. </span>The 10kΩ resistor's ground can join any ground point: pin 3 or the ESP32's GND.</figcaption>
</figure>

- **The divider matters.** The panel's TX is 5V, and the ESP32's pins take at most 3.6V. With 5.6kΩ in series and 10kΩ to ground, the ESP32 sees about 3V. Never connect pin 5 straight to the ESP32.
- **Power the ESP32 through its USB port**, from the buck converter's USB output. The board's own protection then stays in the path, and the plug can't go in backwards.
- **Keep the separate ground wire** from pin 3 to the ESP32's GND, even if the buck converter joins its input and output grounds.
- **On a breadboard,** power the ESP32 from your computer and connect only pins 3, 4 and 5. A slip on pin 1 shorts the panel's supply. Add pin 1 and the buck converter once everything is soldered.
- **If the ESP32 restarts when Wi-Fi starts,** fit a 470µF capacitor across its 5V and GND pins.

The bridge takes about as much power as Texecom's own communicators, which this pin is there for. During a power cut it shortens the battery's standby time a little.

## Check the voltage before you connect

Panels differ, so measure before the ESP32 goes on.

1. Wire the buck converter and the resistors, but leave the ESP32 unplugged.
2. Reconnect the battery and turn the mains back on. If the keypad has left the engineer menu, enter it again.
3. Measure from pin 5 to pin 3: about 5V.
4. Measure where GPIO16 will connect, to ground: about 2.9–3.2V. **Only connect the ESP32 if it's under 3.6V.** If it's higher, power down and check the divider.
5. Power down again, connect the ESP32's GND, GPIO16, GPIO17 and USB, then power back up.

## Check the bridge is online

Within a minute the ESP32 should rejoin Wi-Fi. Check that it answers at the address you noted:

```sh
nc -vz 192.168.1.50 6053
```

Use your bridge's address. Then put the lid back on and leave the engineer menu.

The panel's port runs at 19200 baud, 8 data bits, no parity and **2 stop bits**. The firmware sets all of this. With 1 stop bit, the panel ignores everything it's sent.

Home Assistant may offer to add the bridge as an ESPHome device. That's fine, and gives you its Wi-Fi signal and uptime. The alarm itself reaches Home Assistant through the service, over MQTT.
