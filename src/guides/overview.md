---
title: Dashboard overview
description: See what the alarm is doing, arm and disarm areas, omit zones and use the keypad from your browser.
section: User guide
order: 5
---

## Read the overview

Two words come up everywhere:

- An **area** is a part of the property you arm and disarm together, such as the house or the garage.
- A **zone** is one detector or contact, such as a door contact or a motion sensor. A zone can see movement while its area is disarmed.

<figure>

[![The overview of the simulated Elite 64: areas, the keypad, power and live events](/overview.png)](/overview.png)

<figcaption>The overview, here running against the simulated panel.</figcaption>
</figure>

The overview shows:

- **Areas:** each area's state, whether it's ready to arm, and its arm and disarm buttons.
- **Zones:** the zones in use and what each one sees now.
- **System alerts**, only when there's something to deal with: alarms since the last reset, faults, tampers and areas waiting for a reset.
- **The keypad**, power and the panel's clock.
- **Live events** as they happen.

If the dashboard loses its connection to the service, a banner says so and the controls are turned off until it's back.

After an alarm, find and deal with the cause before you reset. **Reset** appears when a user may reset the area and [`reset`](/permissions/) is on. If the area needs an engineer reset or an anti-code, the alert says so and there's no Reset button: that has to be done at a keypad.

## Arm and disarm

These need [`control`](/permissions/) turned on.

1. Choose **Full arm**, or **Part arm** and then one of the panel's part arms, by the names set on the panel.
2. The dialog lists any open zones. Close any doors or windows that would stop the area arming, then confirm.
3. Leave during the exit time, if the area has one, and check the area shows **Armed** or **Part armed**.

To disarm, choose **Disarm** on the area and enter the code of a panel user who may disarm it. After three wrong codes, code entry is locked for a while across the whole dashboard, and the screen shows how long to wait.

## Omit zones

Omitting a zone leaves that part of the property unprotected until it's put back, so check the panel shows what you expect.

- While an area is disarmed, a zone with the **Omittable** attribute can be omitted or put back from the zone list, with a panel user's code.
- If open zones would stop an area arming and they can all be omitted, the arm dialog offers **Omit and arm** (or **Omit and part arm**).

## Use the keypad

The keypad shows the panel's own screen. Its lights are the panel's too: hover over one to see what it means. For about a minute after someone uses a real keypad, the dashboard works the lights out from the areas instead, and says so.

- **Sound:** the speaker button plays the keypad's own sounds (exit and entry tones, chime, alarms) on this device. It's off until you turn it on. Browsers only allow sound after a click, so after a reload the button turns yellow until you click anywhere on the page.
- **Keys:** with [`keypad`](/permissions/) on, you can press the keys as at a real keypad.
- **Message:** with `keypad` on and the alarm disarmed, choose **Message** under the keypad to show two lines of up to 16 characters on the panel's keypads. The message stays until someone enters a code at a keypad, or you choose **Clear** in the same window.
- **Chime:** with [`chime`](/permissions/) on, turn chime on or off for each area.
- **Clock:** the overview shows how far the panel's clock has drifted. With [`clock`](/permissions/) on, **Set** sets it to the time on the computer running the service, so check that's right first.
