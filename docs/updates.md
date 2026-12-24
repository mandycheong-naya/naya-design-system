# How teams get updates

**Recommendation: use this repository as the plugin marketplace for both Claude and Codex.** Nobody downloads or uploads a ZIP file. The files for it are already in the repository.

1. Someone merges a change into `main` with a new version number.
2. Claude and Codex pick up the new version from GitHub.
3. Everyone who has the skill gets it.

## One skill, two platforms

| File | Read by | Holds |
|---|---|---|
| `plugins/naya-design/skills/naya-design/` | Claude and Codex | The whole skill, in the open [Agent Skills](https://agentskills.io/specification) format |
| `.claude-plugin/marketplace.json`, `plugins/naya-design/.claude-plugin/plugin.json` | Claude | Name, version and location |
| `.agents/plugins/marketplace.json`, `plugins/naya-design/plugin.json` | Codex | Name, version and location |

The four small files hold no design guidance. `npm run build` writes both `plugin.json` files from the version in `package.json`, and `npm run check` fails if either platform points somewhere else or the skill leaves the standard.

## Which setup to use

| You have | Set up | Who does it | Updates arrive |
|---|---|---|---|
| Claude Team or Enterprise | Organization sync from GitHub | One Owner, once | After each push to `main` |
| Claude Code, any plan | Marketplace with auto-update on | Each person, once | In the background after a session starts |
| Claude Code, managed by an admin | The settings below | One admin, once | In the background after a session starts |
| Codex | Marketplace | Each person, once | When the Codex app server starts, or at once with `codex plugin marketplace upgrade` |
| A ChatGPT workspace | Import marketplace | One admin, once | Daily, or at once with **Sync now** |

The steps are in the [README](../README.md#use-the-design-skill). If the teams are in separate organisations, each admin connects this same repository.

### Settings for a Claude Code admin

In managed settings:

```json
{
  "extraKnownMarketplaces": {
    "naya-design-system": {
      "source": { "source": "github", "repo": "mandycheong-naya/naya-design-system" },
      "autoUpdate": true
    }
  },
  "enabledPlugins": { "naya-design@naya-design-system": true }
}
```

Each person still needs read access to this repository on GitHub.

## What to know

- Claude Code only delivers a change when the version number changes. The check on each pull request fails if someone forgets.
- Auto-update in Claude Code is off until someone turns it on.
- `codex exec`, the Codex command for scripts, did not update by itself in our test. Run the upgrade command first.
- A Claude organization sync needs this repository to stay private or internal, and the Claude GitHub App installed on it.
- The components are different: each app chooses when to move to a new release, by changing the version in its own project. That way a change here cannot break an app.

## Sources

Checked on 24 December 2026:
[Sync your organization's plugins from a repository](https://claude.com/docs/plugins/org-sync),
[Host and maintain a marketplace](https://code.claude.com/docs/en/plugins/host-marketplace),
[Manage Claude Code plugins for your organization](https://code.claude.com/docs/en/plugins/org),
[Package your plugin for Codex](https://developers.openai.com/plugins/build/plugins),
[Import and sync plugins from GitHub in ChatGPT](https://learn.chatgpt.com/docs/enterprise/plugin-management),
[Agent Skills specification](https://agentskills.io/specification).
