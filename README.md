# premiumlinkdebrid_frontend

Guest-only frontend for the PremiumLinkDebrid premium link generator.

## 🔗 Backend integration

The browser talks only to this app. Nitro routes in `server/api/` proxy to the WordPress
backend (`/wp-json/api/*`) and forward the visitor's public IP (`cf-connecting-ip` /
`x-forwarded-for`) so guest quotas are tracked per visitor.

| Variable | Default | Description |
| --- | --- | --- |
| `NUXT_BACKEND_URL` | `https://www.premiumlinkdebrid.xyz` | WordPress site hosting the `/wp-json/api/*` endpoints. Production uses `https://api.premiumlinkdebrid.xyz`. |
| `NUXT_DOWNLOAD_DOMAIN` | `premiumlinkdebrid.xyz` | Domain of the seedbox download servers (`<srv>.<domain>`) |
| `NITRO_HOST` / `NITRO_PORT` | — | Bind address for the Nitro server (`127.0.0.1:3002` behind nginx) |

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

## 🚀 Deploy

Production layout:

- `https://www.premiumlinkdebrid.xyz` → Nuxt frontend via the Nitro Node server (`127.0.0.1:3002`)
- `https://api.premiumlinkdebrid.xyz` → WordPress backend (`/var/www/premiumlinkdebrid/public`, `/wp-json/api/*`)
- `https://premiumlinkdebrid.xyz` → `301` redirect to `www`

The frontend lives outside the WordPress `public/` directory and runs as a systemd service on port `3002` (`3000`, `3001`, `7000` and `8000` are already used by other production projects on this server).

Nuxt 4.7 requires Node `^22.22.3` (or `24.15+`). Install it isolated at `/opt/node22` so the existing nvm Node 20 projects are untouched and `www-data` can execute it (nvm under `/root` is not readable by the service user):

```bash
uname -m   # x86_64 -> linux-x64; aarch64 -> linux-arm64
NODE_VER=$(curl -fsSL https://nodejs.org/dist/index.json | grep -o '"version":"v22\.[0-9.]*"' | head -1 | cut -d'"' -f4)
curl -fsSLO "https://nodejs.org/dist/${NODE_VER}/node-${NODE_VER}-linux-x64.tar.xz"
sudo mkdir -p /opt/node22
sudo tar -xJf "node-${NODE_VER}-linux-x64.tar.xz" -C /opt/node22 --strip-components=1
/opt/node22/bin/node -v   # must be >= v22.22.3
```

Then deploy:

```bash
# Confirm the port is free before starting the service
ss -ltnp | grep -E ':(3000|3001|3002|7000|8000)\b'

sudo mkdir -p /var/www/premiumlinkdebrid_frontend
sudo git clone https://github.com/kleyton885/premiumlinkdebrid_frontend.git /var/www/premiumlinkdebrid_frontend
cd /var/www/premiumlinkdebrid_frontend
export PATH=/opt/node22/bin:$PATH   # prevents npm from picking up nvm's Node 20
node -v && npm -v
npm ci
cp .env.example .env   # NITRO_PORT=3002 e NUXT_BACKEND_URL=https://api.premiumlinkdebrid.xyz
npm run build
sudo chown -R www-data:www-data /var/www/premiumlinkdebrid_frontend

sudo cp deploy/premiumlinkdebrid-frontend.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now premiumlinkdebrid-frontend
sudo cp deploy/nginx-premiumlinkdebrid.conf /etc/nginx/sites-available/premiumlinkdebrid.conf
sudo ln -sf /etc/nginx/sites-available/premiumlinkdebrid.conf /etc/nginx/sites-enabled/premiumlinkdebrid.conf
sudo nginx -t && sudo systemctl reload nginx
```

Before switching traffic:

1. Point DNS `api.premiumlinkdebrid.xyz` to the same server and make sure the TLS certificate covers `api.premiumlinkdebrid.xyz` (e.g. wildcard `*.premiumlinkdebrid.xyz`).
2. Update WordPress `siteurl`/`home` to `https://api.premiumlinkdebrid.xyz` and flush permalinks.
3. Verify `https://api.premiumlinkdebrid.xyz/wp-json/api/get_all_supported_hosters` returns JSON.
4. Confirm seedbox/worker configs that call the WordPress API use the new API hostname (the nginx template keeps `www/wp-json/*` proxied to the API host as a compatibility fallback).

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
