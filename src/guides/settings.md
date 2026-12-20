---
title: Settings and backups
description: Find a setting, change it safely, manage users' codes and put back earlier settings from history or a backup.
section: User guide
order: 7
---

## Find a setting

Choose **Find a setting** at the top of the sidebar, or press **⌘K** (**Ctrl K** on Windows and Linux). Type a word such as "bell" to see every matching setting, wherever it is. Each one shows the installation manual's section and number, such as "System config 37", so you can find it at the keypad too.

<figure>

[![Search results for "bell", each with its page and manual reference](/search.png)](/search.png)

<figcaption>Searching for "bell".</figcaption>
</figure>

Settings are grouped in the sidebar as the manual groups them: zones, areas, users, devices, system settings and more. Pages for things your panel doesn't use, such as reporting to an alarm receiving centre, are hidden until you turn on **Show hidden settings**. Pages such as **Bells and sounders** gather related settings from across the panel in one place.

<figure>

[![The Bells and sounders page, with bell settings from several sections of the manual](/topic-bells.png)](/topic-bells.png)

<figcaption>Bells and sounders, one of the pages grouped by topic.</figcaption>
</figure>

The settings shown depend on your panel, and some can't be changed:

- **Unconfirmed:** where the setting lives in the panel hasn't been checked yet. It's read only.
- **Not checked on this model:** the setting comes from Wintex's tables for your model, but hasn't been checked on a real one. It's read only unless the service has `writes_unverified` on.
- **Risky:** changing it could, for example, cut off remote access or start the panel dialling. You're asked to confirm before it's sent.

## Change a setting

Changes need [`writes`](/permissions/) turned on, and every area disarmed. Take a snapshot or a Wintex backup first.

1. Open the page, such as **Zones**, and choose the item, such as zone 9.
2. Make your changes. Nothing is sent yet: the button at the top, **Review (1)**, counts the changes waiting.
3. Choose **Review**. Check each change against the value it replaces, and discard anything you didn't mean.
4. Read any warnings, confirm the risks if asked, and choose **Send to panel**. Keep the tab open until it finishes.

<figure>

[![Editing zone 9, Front Door: its name, zone type and areas](/zone-editor.png)](/zone-editor.png)

<figcaption>Editing a zone.</figcaption>
</figure>

If someone changes the same setting at a keypad while you're editing, the review shows the value when you began, the value on the panel now and your change. Choose **Use panel value** to drop your change, or keep yours and send again.

To set up several items alike, **Copy settings** and **Paste from …** copy one item's settings to another of the same kind. To change several at once, tick them in the list and choose **Edit … together**. Names and codes are never copied.

## Users and codes

The dashboard never shows a code, only whether a user has one. Changing codes needs [`codes`](/permissions/) as well as `writes`.

- **Add a user** opens the next free user. Set their name, areas and options, and send them as above.
- **Set code now**, **Change code now** and **Clear code now** act straight away. Enter the new 4 to 6 digit code twice, then the code of a panel user with **Setup Users** for that user's areas, as at a keypad.
- Change the master and engineer codes at a keypad.

## Undo a change

Open **Settings history**. **Changes sent from the app** lists every change, newest first, with who made it and what it replaced.

- **Undo** puts the old value back, but only if nothing has changed it since.
- **Not sent** marks a change that never reached the panel, so there's nothing to undo.

## Restore from a backup

Open **Backup and restore** to put back many settings at once.

1. Choose what to compare the panel with: a snapshot, a Wintex account file, or Wintex's factory defaults.
2. Choose **Compare**. The differences are listed, item by item.
3. Tick only the items you want back, and choose **Restore**.

Each item is sent on its own. If a restore stops part way, check **Settings history** to see what was sent before you try again. A whole restore can be undone in one go from **Settings history**.

The service takes a snapshot when it starts, every day and after changes at a keypad. Snapshots and backups never include codes. Keep your own backup of the `texecom` folder and the `texecom-data` volume too.
