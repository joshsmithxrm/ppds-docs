---
sidebar_position: 2
title: Skills for AI agents
description: PPDS Skills were written for PPDS 1.x and don't fit PPDS 2.0
---

# Skills for AI agents

:::warning[Not for PPDS 2.0]

[PPDS Skills](https://github.com/joshsmithxrm/ppds-skills) 0.1.2 and earlier were written for PPDS 1.x. They name
commands that PPDS 2.0 removed or renamed, so don't use them with 2.0.

:::

## Use PPDS 2.0 with an agent

Your agent can work with PPDS without skills:

- **Command line:** tell your agent to read `ppds --help`, and `ppds <command> --help` before it uses a command. The
  [CLI reference](../reference/cli/index.md) has the same information.
- **MCP server:** it describes its tools to your agent and only reads. See the
  [MCP reference](../reference/mcp/index.md).

Check the selected environment and the proposed changes before you let an agent write.

## Remove the skills

If you installed them, remove them before you use PPDS 2.0:

- **Claude Code, with the plugin:** `/plugin uninstall ppds@ppds-skills`
- **Copied folders:** delete the seven `ppds-*` folders from `~/.claude/skills/` or `~/.copilot/skills/`, or from the
  `skills` folder in your project.
