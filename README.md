# Linear

[简体中文](README.zh-Hans.md)

## Overview

Track Linear issues across teams, projects and cycles. Review a blocker with its recent comments before asking a teammate for an update.

Live sign-in needs a reviewed public client, a signed Aides service registration and permission from your Linear workspace. Those approvals are pending. The separate MCP search also requires a reviewed tool descriptor. An unavailable connection returns no sample work.

## Features

- Select a team, then narrow issues by project, cycle, owner, workflow state, label, title or inclusive due dates. Open an issue to read recent comments and copy the original link.
- Create an issue in a current team state. Review one assignment, priority change, state transition or comment at a time. Aides compares the observed issue and reads the result back.
- Add **Current cycle blockers** to see open issues with unresolved dependencies in this cycle. In **Edit widgets**, preview small, medium and large sizes with fictional issues, even offline. The dashboard shows only live results and a check time. It has no offline cache.
- Ask **Review Linear blockers** to draft follow-ups in English or Chinese. A draft stays unsent until you select the issue and approve the change.

## Getting started

1. In a compatible Aides workspace install Linear and enable it in an Area. Once available, select **Linear issues** in Accounts and connect as yourself. Begin with read access. Check the organization before continuing.
2. In an approved Linear GraphQL explorer, use the read below to find your organization and team IDs. Choose the intended team by ID. For more than 50 teams, ask a workspace administrator for the matching UUID. Never enter a token in Chat.
3. Bind one team to **Team issues** as lowercase `organizationUUID/teamUUID`. Switch bindings to change teams or accounts. Enable only the actions you need.
4. Pick **Show** and **Filters**, then refresh. Clear any cycle filter for current-cycle modes. Under **More issues or choices**, paste the next cursor into its matching field and refresh with unchanged filters. Clear cursors after changing filters. Select a row to review its details and edits.
5. For the optional **Linear MCP search**, connect the separate read-only account and grant its team UUID alone. Choose that channel explicitly. It never supplies write authority.

~~~graphql
query Setup {
  viewer { organization { id } teams(first: 50) { nodes { id name } } }
}
~~~

## Examples

- “Summarize unfinished issues due this week and draft a follow-up comment for each blocker.” Confirm your date range. Compare the drafts with the latest comments, then select only the issues you want to update.
- “Which issues in the current cycle are blocked?” Open the Widget, then use the team page for the full list. Select **All** to check an issue that left the open list.
- “为当前周期中我选中的阻塞问题拟一条评论，先不要发送。”

## Requirements

Aides 0.8.6 or later with service v1, ecosystem services v2, Chat summary v1 and Widget presentation v1, a network connection and a Linear account with team access. Workspace policies, plan costs and [rate limits](https://linear.app/developers/rate-limiting) apply. There is no extra component fee. Stop on access errors and check Accounts. After a rate limit, wait before refreshing.

The list returns up to 12 issues per page. Each choice list returns up to 25 entries, and details show up to five comments per page. An ellipsis marks clipped previews. **partial** means more results may exist. A failed request does not establish that a team has no blockers.

## Permissions

[Personal OAuth with PKCE](https://linear.app/developers/oauth-2-0-authentication) uses `read`, plus `issues:create` for issue creation and changes or `comments:create` for comments. The host sends fixed [GraphQL operations](https://linear.app/developers/graphql). [Linear MCP](https://linear.app/docs/mcp) uses a separate read-only grant. Display is scoped to the selected resource. Local model use requires a separate selection and approval. Cloud model use, storage, indexing, vectorization and automation are disabled for these results.

Check the team, issue, previous values and proposed change. Linear can notify subscribers and people mentioned in comments. The check and write are not atomic. Refresh on conflict. After a lost receipt, check the original and activity before deciding whether another change is necessary. Never replay an uncertain write.

To upgrade, keep your binding and check disabled actions before granting new scopes. Disconnect in Accounts and revoke the application in Linear to stop access. Remove the Widget or component when finished. Issues and comments posted to Linear remain there.

## Development

Use Node.js 24.12 or later. For this unreleased source, use a matching CLI and SDK checkout that supports `connectors/` and Widget presentation v1. The [workflow pin](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020) predates these changes. Set AIDES_COMPONENT_CLI to the absolute path of cli/index.mts. Check that `inspect` lists `ecosystemServices` v2 and `widgetPresentation` v1 under `hostRequirements`.

~~~sh
node "$AIDES_COMPONENT_CLI" inspect
node "$AIDES_COMPONENT_CLI" validate
node "$AIDES_COMPONENT_CLI" locales
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node --test test/*.test.mjs
node "$AIDES_COMPONENT_CLI" publication check
node "$AIDES_COMPONENT_CLI" publication check --version 1.0.0
node "$AIDES_COMPONENT_CLI" package
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
~~~

Use the isolated desktop preview with `test/fixtures/preview.json` for both the View and Widget. Check normal, empty, error and denied states in both languages. Recheck permissions, stale edits, lost receipts and revocation with an authorized test tenant before distribution. Never use private work data as fixtures.

## Contributing

Follow the [creator checklist](CONTRIBUTING.md). Include synthetic cases and update both language files with each UI change. Review [version notes](CHANGELOG.md) before an upgrade.

## License

[MIT](LICENSE)
