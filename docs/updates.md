# How teams get updates

**Recommendation: use this repository as a Claude plugin marketplace, with automatic sync.** Nobody downloads or uploads a ZIP file. The files for it are already in the repository.

1. Someone merges a change into `main` with a new version number.
2. Claude picks up the new version from GitHub.
3. Everyone who has the skill gets it.

## Which setup to use

| You have | Set up | Who does it | Updates arrive |
|---|---|---|---|
| Claude Team or Enterprise | Organization sync from GitHub | One Owner, once | After each push to `main` |
| Claude Code, any plan | Marketplace with auto-update on | Each person, once | In the background after a session starts |
| Claude Code, managed by an admin | The settings below | One admin, once | In the background after a session starts |
| A personal Claude plan, without Claude Code | No automatic route for a private repository that we could confirm. Move to a Team plan or use Claude Code | | |

Organization sync is the best choice if both teams share one Claude organization: it is set up once, and members need no GitHub account. If the teams are in separate Claude organizations, each Owner connects this same repository.

The steps for the first two are in the [README](../README.md#use-the-design-skill).

### Settings for an admin

In managed settings for Claude Code:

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
- Organization sync needs this repository to stay private or internal, and the Claude GitHub App installed on it.
- The components are different: each app chooses when to move to a new release, by changing the version in its own project. That way a change here cannot break an app.

## Sources

Checked on 23 December 2026:
[Sync your organization's plugins from a repository](https://claude.com/docs/plugins/org-sync),
[Host and maintain a marketplace](https://code.claude.com/docs/en/plugins/host-marketplace),
[Manage Claude Code plugins for your organization](https://code.claude.com/docs/en/plugins/org).
