---
title: Diagnostics and tests
description: Investigate a quiet detector, run a walk test and search the panel’s event history.
section: User guide
order: 8
---

## Investigate a detector

In **Diagnostics**, find the zone and compare its last detection with its last message. A wireless check-in shows that the device communicated even when it detected no movement. Check battery, supervision and the weakest radio hop. A zone quiet for over two weeks deserves a closer look, especially in a busy room.

For wider problems, compare mains and battery readings with recent keypad and expander trouble. An unmapped status means that reading is unavailable.

## Run a walk test

With the system disarmed, open **Walk test**, select the zones and start. Walk past each detector or open and close the relevant door. Wait for a tick beside each zone, then finish. Print the report or revisit missed zones. This page listens for activity without arming the system or driving the sounders.

## Test sounders and outputs

> **System tests** can activate real equipment, including the external bell. Check what each output drives, warn anyone affected and stay on site. The dashboard test command requires no panel code once `gateway.tests` is enabled.

Choose the test and duration. For an output test, verify the selected outputs before starting. Use **Stop** to finish early. The service also stops the test when time expires or an area is armed. The soak test section reports zones under observation and failures. An engineer starts soak tests at the keypad.

## Export an event timeline

In **Event logs**, choose the system, mandatory or alarm log. Filter by date and search for the zone or event. With `data_dir` configured, **Load older** reaches records retained by the service. **Archived** marks events the panel has overwritten. CSV export covers the filtered range. Treat exports as private because they can reveal occupancy patterns.
