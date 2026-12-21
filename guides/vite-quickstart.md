---
title: Vite quick start
date: 2026-12-21
order: 6
section: For developers
description: Build a Vite app, publish dist/ to a free address with the xmit CLI and make client-side routes work on refresh.
---

Let's get a [Vite](https://vite.dev/guide/) app online at a free address. You'll need a [current LTS version of Node.js](https://nodejs.org/en/download) with npm.

## Build the app

Already have a Vite project? Open a terminal in its root directory and skip the first two commands. For a new project we'll use React and TypeScript.

```sh
npm create vite@latest hello -- --template react-ts --no-interactive
cd hello
npm install --save-dev @xmit.co/xmit
npm run build
```

Look for `dist/index.html`. The [production build](https://vite.dev/guide/static-deploy.html) in `dist/` is all we'll upload.

## Pick an address

Open [Publish a site](https://xmit.co/admin/new?deploy=cli). Sign up or sign in with a passkey. If you don't have a team yet, give it a name and click **Create team**.

Type a short name and pick an available suggestion ending in `.xmit.dev` or `.madethis.site`. Click **Create site** and choose **xmit CLI**. We'll use `stargazers.xmit.dev` below. Substitute the address you chose.

## Launch from your terminal

On your computer, run the following command and leave it waiting for input.

```sh
npx xmit set-key
```

Open [Personal API keys](https://xmit.co/admin/user#api-keys), name a key after your computer and click **Create key**. Copy the key, paste it at the prompt and press **Enter**. You won't see the characters as you paste. You only need to do this once on this computer.

Now upload the build. With **Launch on upload** enabled, this also makes it public.

```sh
npx xmit stargazers.xmit.dev dist/
```

Open your address over HTTPS. If the CLI only printed a preview link, **Launch on upload** is off. Open your site in [Admin](https://xmit.co/admin), go to **Publishing history** → **Uploads**, preview the upload and click **Launch**.

Change the `<title>` in your project's `index.html`. Run `npm run build` and the upload command again. Once the new version is live, reload the page and check the title in your browser tab.

## If you use a client-side router

If clicking a link to `/events` works but reloading that page gives you a 404, put this [SPA fallback](https://xmit.co/docs?configTab=spa#config) in `public/xmit.toml`.

```toml
fallback = "index.html"
```

Rebuild, check that Vite copied the file to `dist/xmit.toml`, and upload again. Open `/events` directly. Your app now handles unmatched paths, including typos, so leave this out if you want xmit to serve a regular 404.

For a working example, [download the sky log and test its routes and cache headers](/guides/spa-routing/).

You can [automate the build and upload with GitHub Actions](/guides/end-to-end/) or [add your own domain](/guides/custom-domain/).
