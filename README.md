# discord-mcp-cli

> Discord operations from the command line and MCP, with bot, user and webhook auth.

[![GitHub Workflow Status](https://img.shields.io/github/actions/workflow/status/otnc/discord-mcp-cli/ci.yml?branch=main)](https://github.com/otnc/discord-mcp-cli/actions)
[![License](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue)](#license)

> [!WARNING]
> This project is under early development. Nothing is published to npm yet.

## Packages

| Package | Description |
| --- | --- |
| [`@djsk/discord-cli`](./packages/cli) | `discord-cli` command |
| [`@djsk/discord-mcp`](./packages/mcp) | `discord-mcp` MCP server (stdio and Streamable HTTP) |

Both share a private core that talks to the Discord REST API directly, without a Discord library. The core is bundled into each package and is not published.

## User tokens

Automating a user account (a "selfbot") is against Discord's Terms of Service and can get the account banned. User profiles stay disabled until you opt in explicitly, and you use them at your own risk.

## Requirements

- Node.js >= 22

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## License

Licensed under either of

- [Apache License, Version 2.0](./LICENSE-APACHE)
- [MIT License](./LICENSE-MIT)

at your option.
