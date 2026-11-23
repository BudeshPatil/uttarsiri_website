# Innoventies — run & deploy

## System layout

| Piece   | Repo                     | Local port | Staging URL |
|---------|--------------------------|-----------|-------------|
| API     | `innoventies-nodejs`     | 5004      | `https://dev.innoventies.com/api` (PM2 `innoventies-api`) |
| Website | `innoventies-website`    | 5104      | `https://dev.innoventies.com` (PM2 `innoventies-website`) |
| Admin   | `innoventies-dashboard`  | 4303      | `https://dev.innoventies.com/admin` (static, Apache) |

Staging is a Linux box managed with aaPanel: Apache terminates TLS and reverse-proxies
to the two PM2 Node processes; the admin bundle is served as static files.

## Run locally

```bash
cp .env.example .env.local   # first time only
npm install
npm run dev                  # http://localhost:5104
```

The API must be running on 5004 first, and its `CORS_ORIGIN` must include
`http://localhost:5104`.

## Environments

`NEXT_PUBLIC_*` variables are **baked in at build time**, not read at runtime — changing
`.env.staging` requires a rebuild, not just a restart.

| File | Used by | API base |
|------|---------|----------|
| `.env.local`      | `npm run dev`              | `http://localhost:5004/api` |
| `.env.staging`    | `npm run build:staging`    | `https://dev.innoventies.com/api` |
| `.env.production` | `npm run build:production` | `https://innoventies.com/api` |

Next only auto-loads `.env.local`/`.env.production`, so the `build:staging` script sources
`.env.staging` into the shell before calling `next build`.

## Deploy to staging

The website **must** run as a Node process — it cannot be static files. `/blogs/[slug]`,
`/portfolio/[slug]` and `/services/[slug]` have no `generateStaticParams`, so Next renders
them per request. Apache reverse-proxies `/` to that process.

One-time setup on the server:

```bash
cd /www/wwwroot/dev.innoventies.com
git clone https://github.com/BudeshPatil/innoventies-website.git website
cd website
cp .env.example .env.staging      # NEXT_PUBLIC_API_URL=https://dev.innoventies.com/api
npm ci && npm run build:staging
pm2 start ecosystem.config.cjs
pm2 save && pm2 startup           # run the command pm2 startup prints
```

Then install `apache.conf` as the staging vhost
(`/www/server/panel/vhost/apache/dev.innoventies.com.conf`) and reload Apache.
That one file routes all three pieces:

| Path | Goes to |
|------|---------|
| `/api/` (incl. `/api/health`), `/public/` | Express API on 5004 |
| `/admin/` | static Vite bundle on disk |
| `/` | this Next.js process on 5104 |

Every deploy after that:

```bash
cd /www/wwwroot/dev.innoventies.com/website && ./deploy.sh
```

### Two things the vhost gets wrong if you hand-edit it

- **`ProxyPass /` must stay last.** `/api/`, `/public/` and `ProxyPass /admin !`
  all have to come before it, or the catch-all swallows them.
- **Basic auth belongs in `<Location />`, not `<Directory>`.** A proxied request never
  touches the filesystem, so a `<Directory>` auth block silently stops applying the moment
  the website stops being served from disk. The same applies to the `<Files>` dotfile deny,
  which is why the vhost also carries a URL-based `<LocationMatch>` for it.

## Verify

```bash
curl https://dev.innoventies.com/api/health             # API, no auth
curl https://dev.innoventies.com/api/services/public    # API, no auth
curl -I https://dev.innoventies.com/admin/              # dashboard, no auth
curl -I -u admin:PASS https://dev.innoventies.com/      # website, behind basic auth
```
