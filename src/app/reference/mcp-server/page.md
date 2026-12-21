---
title: Integrate AI agents with the MCP Server
nextjs:
  metadata:
    title: Integrate AI agents with the MCP Server
    description: Inkdrop provides an MCP server for AI integration, allowing you to use AI models for various tasks within your notes.
---

AI integration is becoming increasingly important for tech note-taking workflows.  
Inkdrop has [built-in AI features](/reference/ai-integrations) for writing and editing in the app, and it also provides an MCP server so the AI agent of your choice can read and write your notes and notebooks.

## MCP Server

A [Model Context Protocol](https://github.com/modelcontextprotocol) server is a server that allows you to interact with AI models using a standardized protocol.
Inkdrop provides an MCP server that enables AI integration with your notes.

It allows AI to search your notes, understand their context, and generate new notes based on your existing content.

## Set up

{% video src="https://site-cdn.inkdrop.app/tutorial/onboarding/connect-your-agent.mp4" poster="https://site-cdn.inkdrop.app/tutorial/onboarding/connect-your-agent.jpg" /%}

Go to **Preferences > Integrations** on macOS or **File > Settings > Integrations** on Windows and Linux, then turn on **MCP Server**.

![Preferences window](/images/mcp-server_preferences.png)

Turning it on starts the local HTTP server that the MCP server connects to, and generates a username and password for it if you don't have one yet.
To change the port or the credentials, select **Open Local Server Settings**.

Now expand **Set Up Your AI Agent** and copy the setup for the agent you use.
The commands shown there already have your own server URL and credentials filled in — the examples below use placeholders instead.

### Claude Code

```sh
claude mcp add inkdrop --scope user \
  --env INKDROP_LOCAL_SERVER_URL=http://localhost:19840 \
  --env INKDROP_LOCAL_USERNAME=your-local-server-username \
  --env INKDROP_LOCAL_PASSWORD=your-local-server-password \
  -- npx -y @inkdropapp/mcp-server@latest
```

### Codex

```sh
codex mcp add inkdrop \
  --env INKDROP_LOCAL_SERVER_URL=http://localhost:19840 \
  --env INKDROP_LOCAL_USERNAME=your-local-server-username \
  --env INKDROP_LOCAL_PASSWORD=your-local-server-password \
  -- npx -y @inkdropapp/mcp-server@latest
```

### Antigravity CLI

```sh
agy mcp add \
  --env INKDROP_LOCAL_SERVER_URL=http://localhost:19840 \
  --env INKDROP_LOCAL_USERNAME=your-local-server-username \
  --env INKDROP_LOCAL_PASSWORD=your-local-server-password \
  inkdrop -- npx -y @inkdropapp/mcp-server@latest
```

### Other agents

Agents without a CLI need the server added to their MCP configuration file:

- **Claude Desktop**:
  - macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
  - Windows: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "inkdrop": {
      "command": "npx",
      "args": ["-y", "@inkdropapp/mcp-server@latest"],
      "env": {
        "INKDROP_LOCAL_SERVER_URL": "http://localhost:19840",
        "INKDROP_LOCAL_USERNAME": "your-local-server-username",
        "INKDROP_LOCAL_PASSWORD": "your-local-server-password"
      }
    }
  }
}
```

## See what your agents are doing

AI agents work fast, and it's easy to lose track of what they've read and changed.
While an agent works on your notes through the MCP server, Inkdrop shows it in the main window.

{% video src="https://site-cdn.inkdrop.app/release-notes/v6.4.0-agent_activity.mp4" /%}

### Agent activity

The bottom of the sidebar shows how many agents are connected, such as "2 agents connected", with the icon of each client.

![Agent activity at the bottom of the sidebar](/images/mcp-server_agent-activity-panel.webp)

- Click the chevron to expand the list of sessions. Each session lists the notes it read, wrote or deleted, with how long ago.
- Click a note in the list to open it.
- Drag the list to resize it. Inkdrop remembers its size.

### Live highlights in the note list

A note's row flashes when an agent reads it (teal) or writes it (amber).

![A note being read by an agent](/images/mcp-server_agent-activity-read.png)

![A note being written by an agent](/images/mcp-server_agent-activity-write.png)

### Unread notes

A note that an agent creates or updates gets an amber dot in the note list, so you can tell what to review.
The dot goes away when you open the note, and it syncs across your computers.

### Hide the agent activity

Turn off **Show Agent Activity** in **Preferences > Integrations**. The unread dots stay.

### Requirements

Agent activity needs Inkdrop v6.4.0 or later and the latest version of the MCP server:

- If your configuration runs `@inkdropapp/mcp-server@latest`, as in the examples above, restart your AI client.
- If it runs `@inkdropapp/mcp-server` without `@latest`, change it to `@inkdropapp/mcp-server@latest`, then restart the client.

## Tools

The MCP server lets an agent search, read, create and update your notes, notebooks and tags.
For the tools it currently supports, please check out [the repository](https://github.com/inkdropapp/mcp-server).
