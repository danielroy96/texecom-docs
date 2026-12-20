---
title: Settings and backups
description: Find a setting by name, review a staged change and recover earlier values using history or a backup.
section: User guide
order: 7
---

## Find a setting

Use **Find a setting** or press **⌘K** on a Mac. Search for a term such as “bell” to find related options across pages. The installation manual’s section and option number help you match each result to the keypad.

[![Search results for bell settings with manual references](/search.png)](/search.png)

Open [Bells and sounders](/topic-bells.png) to see the options grouped by topic. The service supplies the list of fields for your panel. Fields marked **Unconfirmed** stay read-only.

## Rename a zone

1. Make a backup and verify that all areas are disarmed. Check [gateway permissions](/permissions/) before editing.
2. Open **Zones**, select the correct zone number and edit its name. Check the staged change count.
3. Open **Review and send**. Compare the old and new values and remove any unrelated edits before sending.
4. Check **Settings history** for the result. If someone changed the value at the keypad during your edit, refresh and review the new value before trying again.

[![Zone editor showing the Front Door name, zone type and area assignments](/zone-editor.png)](/zone-editor.png)

**Copy settings** and **Paste from …** stage changes between items of the same kind. Names and other text stay with their original items.

## Manage user codes

The dashboard shows whether a code exists. **Set code** requires a new four to six digit code entered twice and authorisation from a panel user with Setup Users permission covering the relevant areas. **Clear code** removes the user’s code. Use the physical keypad for master and engineer codes.

## Undo or restore

For one mistake, open **Settings history → Changes sent from the app**. The journal records who made the change. **Undo** works only while the panel still holds the value sent. Entries marked **Not sent** have nothing to undo.

For several changes, open **Backup and restore**. Compare a snapshot, a compatible Wintex account or factory defaults with the panel. Review the differences and select only the fields you intend to restore. The service applies eligible items individually. If a restore stops, check history for completed writes before continuing.

Snapshots exclude user codes. Keep separate secure backups of your installation and Docker data.
