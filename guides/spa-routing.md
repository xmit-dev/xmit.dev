---
title: Fixing 404s on refresh in a single-page app
date: 2026-12-21
order: 13
section: For developers
description: Make deep links work on xmit, spot a missing script masquerading as HTML and cache versioned assets safely.
---

Click **Orion in December** in our sky log and you'll see a sketch at `/nights/orion`. Copy the address and send it to a friend. Why would they get a 404?

The click ran some JavaScript. It changed the address and drew the page without asking xmit for a file. Your friend's browser has to ask for `/nights/orion` before it can run any JavaScript. There's no such file in our upload.

## Give the browser a starting point

[Download the sky log](/examples/sky-log.zip). It contains just three files.

- `index.html` has the notebook entries and the sketch.
- `log.v1.js` picks the entry to show based on the address.
- `xmit.toml` tells xmit what to do when there's no matching file.

Want to reproduce the problem first? Make a second ZIP with just the HTML and JavaScript. Upload it to a new site, open the preview, follow the link and reload. After the 404, return to xmit and click **Choose a different ZIP**.

Now [upload the original ZIP](/guides/publish-zip/) with all three files.

The first line of `xmit.toml` fixes the 404.

```toml
fallback = "index.html"
```

xmit serves the contents of `index.html` with status **200** and leaves `/nights/orion` in the address bar. The script reads that path and shows the sketch.

For your own app, put this line at the top of `xmit.toml`, before any sections. Upload the file alongside `index.html`. With [Vite](/guides/vite-quickstart/), put it in [`public/xmit.toml`](https://vite.dev/guide/assets.html#the-public-directory) and rebuild. Check for `dist/xmit.toml` before uploading.

## Test a visit from scratch

1. Open the sky log in the preview. Click **Orion in December**. Use **Back** and **Forward** to check the two views.
2. Reload the sketch. You should still see Orion. Once you've launched, try the same address in a new browser window.
3. Change the path to `/nights/typo`. Our app says **No entry here**. xmit still sent a **200**, so this won't appear in your [404 report](/guides/broken-links/).

Seeing a blank page on reload? Open your browser's **Network** panel and reload again. Check the URL and response type of the script. From `/nights/orion`, a relative link like `log.v1.js` requests `/nights/log.v1.js`. The fallback returns HTML there. The leading slash in `src="/log.v1.js"` gets us the JavaScript at the root of the site.

## Cache the script

We'd like returning visitors to reuse the script for a year. We also want them to see next month's entries as soon as we launch. Here's the rest of our [configuration](https://xmit.co/docs?configTab=headers#config).

```toml
[[headers]]
on = '^/log\.v1\.js$'
name = "cache-control"
value = "public, max-age=31536000, immutable"
```

This matches just `/log.v1.js`. If we ever change the script, we'll name it `log.v2.js`, update the script tag and change the rule in the same upload. Vite gives built assets new names automatically when their contents change.

Header rules match the requested path. A blanket rule for all `.js` requests could cache the fallback HTML for a missing script for a year. Leave the long-lived rule out if you reuse filenames.

Try these commands with your own address. Look for `immutable` on the JavaScript response only.

```sh
curl -I https://sky-log.example.org/log.v1.js
curl -I https://sky-log.example.org/nights/orion
```

## What if each page has its own file?

Skip the fallback. To show a helpful page while keeping a real **404**, upload a `404.html` with a link home and use this top-level setting instead.

```toml
404 = "404.html"
```
