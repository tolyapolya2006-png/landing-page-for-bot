# Stud Me

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_vjSyPoJ2wtRgTejTrkmFZe6XhqKA)

## Getting Started

First, run the development server:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Static production deploy

The project is configured as a Next.js static export. Build it with:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm build
```

The production-ready static files are generated in the `out/` directory.
Copy the contents of `out/` to the web root served by Caddy or Nginx. A Node.js
runtime is not required on the production server when this static export is
used.

Example deployment:

```bash
rsync -av --delete out/ deploy@server:/var/www/studme/
```

Example `Caddyfile`:

```caddyfile
studme.ru, www.studme.ru {
	root * /var/www/studme
	try_files {path} {path}/ /index.html
	file_server
}
```

Caddy obtains and renews TLS certificates automatically when both domain names
point to the server and ports 80 and 443 are reachable.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.
