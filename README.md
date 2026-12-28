# premiumlinkdebrid_frontend

Guest-only frontend for the PremiumLinkDebrid premium link generator.

## 🔗 Backend integration

The browser talks only to this app. Nitro routes in `server/api/` proxy to the WordPress
backend (`/wp-json/api/*`) and forward the visitor's public IP (`cf-connecting-ip` /
`x-forwarded-for`) so guest quotas are tracked per visitor.

| Variable | Default | Description |
| --- | --- | --- |
| `NUXT_BACKEND_URL` | `https://www.premiumlinkdebrid.xyz` | WordPress site hosting the `/wp-json/api/*` endpoints |
| `NUXT_DOWNLOAD_DOMAIN` | `premiumlinkdebrid.xyz` | Domain of the seedbox download servers (`<srv>.<domain>`) |

### Routes

- `/` — link generator, guest daily limits and supported hosters list.
- `/generator/:domain` — hoster-specific generator page with status, usage guide and FAQ.
- `/dl/:uniqid/host/:host` — download page; polls `getDownloadLink2.php` through `/api/download/:host/:uniqid`.
- `/redirect/:link` — ads redirect page; decodes the base64 target and validates it via `/api/check_ads_link`.

## ❗️ Vuetify documentation

## ❗️ Documentation

- Primary docs: https://vuetifyjs.com/
- Getting started guide: https://vuetifyjs.com/en/getting-started/installation/
- Community support: https://community.vuetifyjs.com/
- Issue tracker: https://issues.vuetifyjs.com/

## 🧱 Stack

- Framework: Nuxt 4
- UI Library: Vuetify
- Language: TypeScript
- Package manager: npm

## 🧭 Start Here

- Main entry: `app/app.vue`
- Main app component: `app/app.vue`
- Main styles: `app/assets/styles/`
- Plugin setup: `app/plugins/`

## 📁 Project Structure

- `app/pages/` — application routes
- `app/components/` — reusable Vue components
- `app/assets/` — styles and static assets used in app
- `app/plugins/` — Nuxt plugins
- `public/` — static public files

## ✨ Enabled Features

- ESLint
- Vuetify MCP

## 💿 Install

Use your selected package manager (npm) to install dependencies:

```bash
npm install
```

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

## 🧪 Available Scripts

- `npm run build`
- `npm run dev`
- `npm run generate`
- `npm run preview`
- `npm run postinstall`
- `npm run lint`
- `npm run lint:fix`

## 🤖 Vuetify MCP Server

This project is configured with the Vuetify Model Context Protocol (MCP) server.
To install and configure the MCP server for your favorite IDE (Cursor, Trae, Windsurf, VS Code, Claude Desktop, etc.) run:

```bash
npx -y @vuetify/mcp-cli
```

This will open an interactive setup wizard to help you connect your AI assistant to the Vuetify ecosystem.

## 💪 Support Vuetify Development

This project uses Vuetify - an MIT licensed Open Source project. We are glad to welcome contributors and any support for ongoing development:

- Contribute to Vuetify and ecosystem projects: https://github.com/vuetifyjs
- Request enterprise support: https://support.vuetifyjs.com/
- Sponsor on GitHub: https://github.com/sponsors/vuetifyjs
- Support on Open Collective: https://opencollective.com/vuetify
