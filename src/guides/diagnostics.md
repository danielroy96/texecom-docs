---
title: Diagnostics and tests
description: Check a quiet detector, run a walk test, test the sounders and search the panel's event log.
section: User guide
order: 8
---

## Check a detector

Open **Diagnostics** and find the zone.

- **Last active** is when the zone last saw something. For a wireless zone, **Last message** is when the panel last heard from it at all. Wireless detectors check in regularly even when nothing moves, so a recent message with an old activity usually means the detector works and the room has been empty.
- For a wireless zone, check its battery, supervision and signal. The signal shown is the weakest step between the detector and the panel.
- A zone that's been quiet for more than two weeks is marked. That's worth a look in a room that's often used.

Diagnostics also shows the panel's mains and battery readings, the keypads and expanders with recent tampers and trouble, and the outputs. Anything the dashboard can't read from your panel yet says so.

## Run a walk test

1. Disarm the areas the zones are in.
2. Open **Walk test**, tick the zones to check, and choose **Start listening**.
3. Walk past each detector, and open and close each door or window. Each zone gets a tick when it's seen.
4. Choose **Finish** to see which zones weren't seen, and **Print** to keep a copy.

The walk test only listens: the alarm works as normal throughout, and nothing sounds. A zone that isn't seen isn't necessarily faulty, so try it again before calling an engineer. For the panel's own engineer walk test, use the keypad.

## Test the sounders and outputs

**System tests** needs [`tests`](/permissions/) turned on.

> These tests set off real equipment, including the outside bell, and need no code. Know what each output drives, warn the neighbours and anyone at home, and stay with the panel until the test ends.

Choose the test and how long it runs. For an output test, check which outputs you've picked first. **Stop** ends a test early. The service also stops it when the time is up, or if an area is armed.

The soak test section shows zones on soak test (**On test**) and any that have failed. An engineer starts an area soak test from the keypad.

## Search the event log

Open **Event logs** and choose the system, mandatory or alarm log.

- Search for a zone, user or event, and choose dates to narrow it down.
- **Load older** reads further back. While you're searching, it's **Search older events**.
- **Archived** marks events the panel itself has overwritten. The service keeps these in its `data_dir`.
- **Export** saves the events that match as a CSV file, for a spreadsheet.

The log shows when people come and go, so keep exports private.
