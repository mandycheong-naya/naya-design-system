# Quick Start Guide

For anyone who makes NAYA prototypes with AI. Install the NAYA design skill once, then ask for a screen. You don't need a GitHub account, a ZIP file or any coding.

## Claude Pro, Claude Team and Claude Code

One install covers Claude on the web, desktop and phone, and Claude Code when you sign in to it with the same Claude account.

1. Open [your Claude plugins page](https://claude.ai/customize/plugins).
2. Select **Add**, then **Add marketplace**.
3. Paste this and confirm:

```
mandycheong-naya/naya-design-system
```

4. Find **naya-design** in the list and select **Add**. The skill isn't installed until you do this.
5. Open the marketplace you added and turn on **Sync automatically**.

Then start a new chat and type `/naya`. If **naya-design** shows in the list, you're ready. If Claude Code is open, close it and open it again.

On Claude Team, you may not see **Add marketplace**. If so, ask the person who manages your Claude Team to turn on **User-created skills**.

## Codex

In the ChatGPT desktop app (we haven't tried these buttons ourselves yet, so names may differ a little):

1. Open **Plugins** in the Codex sidebar.
2. Select the arrow at the top, next to **Create** or **+**, then **Add marketplace**.
3. Paste this in **Source**, leave the other boxes as they are, and select **Add marketplace**:

```
mandycheong-naya/naya-design-system
```

4. Find **NAYA Design** in the list and add it. The skill isn't installed until you do this.
5. Close the app and open it again.

## Ask for a screen

Say which app it is for and what the screen must do.

In Claude:

> Use the NAYA design skill. Build a phone screen for the PH worker app where a worker adds a bank account.

In Codex, start with the skill's name, because Codex doesn't always pick it by itself:

> $naya-design:naya-design Build a phone screen for the IND worker app where a worker adds a bank account.

The same skill designs the Admin Portal. Say so, and it makes a desktop page:

> Use the NAYA design skill. Build an Admin Portal page where staff find and review new companies.

The result should have blue buttons, rounded white cards on light grey, and the Inter font. An Admin Portal page also has a sidebar on the left. If it doesn't, ask: "Did you use the NAYA design skill?"

## Get updates

You never download or install anything again.

| You use | A new version arrives | To get it right away |
|---|---|---|
| Claude on the web, desktop or phone | By itself, when **Sync automatically** is on | On the plugins page, open the marketplace and select **Check for updates** |
| Claude Code | The next time you open it | Close it and open it again |
| Codex | When you open the app | Close the app and open it again |

After an update, start a new chat. The newest version and what changed are in the [changelog](../CHANGELOG.md).

## If something goes wrong

| You see | Do this |
|---|---|
| **naya-design** doesn't show when you type `/naya` | Go back to step 4 and select **Add** on **naya-design** itself. Also check that you are signed in to the right Claude account |
| The marketplace can't be found | Check that you pasted the whole name, with no spaces |
| Claude asks you to connect GitHub | The repository has been made private. Ask its owner for access |
| The screen doesn't look like NAYA | Start a new chat and name the skill in your first message |
| There is no **Plugins** page in Codex | Update the ChatGPT desktop app. Codex inside a code editor doesn't support plugins |
