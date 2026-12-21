---
title: How we publish xmit.dev
date: 2026-12-21
order: 14
section: For developers
description: Add a post to a local copy of xmit.dev, follow it into the home page and JSON Feed, and see what we upload to xmit.
---

This page started as [a Markdown file on GitHub](https://github.com/xmit-dev/xmit.dev/blob/main/guides/how-we-publish.md). We use [Eleventy](https://www.11ty.dev/) to turn it into HTML and the xmit CLI to put it online.

Let's add a post to a local copy of the site. With one file we'll get a new page, a link on the home page and an entry in the feed.

## Run the site locally

You'll need [Git](https://git-scm.com/downloads), [Node.js](https://nodejs.org/en/download) and [Bun](https://bun.sh/). No xmit account needed.

```sh
git clone https://github.com/xmit-dev/xmit.dev.git
cd xmit.dev
bun install --frozen-lockfile
bun run start
```

Open the local address Eleventy prints. Leave it running and create `posts/first-light.md` in your editor.

```md
---
title: First light at Pine Hill
date: 2026-12-21
---

We pointed the new telescope at **Saturn**. Everyone saw the rings.
```

Save the file. On your local home page, look for **First light at Pine Hill** under **Posts**. Follow the link to `/posts/first-light/`. Now open `/feed.json` on the same local server and search for the title. You'll see the paragraph in HTML. The feed uses absolute links to the public site, so the new link in it won't work online.

## Where did those links come from?

Open [`posts/posts.json`](https://github.com/xmit-dev/xmit.dev/blob/main/posts/posts.json). These two settings apply to everything we write in that folder.

```json
{
  "layout": "post.html",
  "tags": "post"
}
```

The layout in `_includes/post.html` adds the date and wraps the post in an article. It uses `_includes/layout.html` for the title, styles and footer.

The tag puts the page in `collections.post`. Both [`index.html`](https://github.com/xmit-dev/xmit.dev/blob/main/index.html) and [`feed.json.njk`](https://github.com/xmit-dev/xmit.dev/blob/main/feed.json.njk) loop over that collection. Guides use the same layout with a different tag, `guide`. That's why the page you're reading appears under [Guides](/#guides) and stays out of the blog feed.

## See what goes online

Stop the local server with **Ctrl+C**. Build once and open the resulting `dist/` folder.

```sh
bun run build
```

Look for `posts/first-light/index.html`, `index.html` and `feed.json`. You'll also find the [example ZIPs](/guides/publish-zip/) in `examples/`. Our [Eleventy configuration](https://github.com/xmit-dev/xmit.dev/blob/main/.eleventy.js) packages them from a list of files in `_includes/examples/`. That way we can try a starter locally without accidentally including its installed dependencies in the download.

We use [passthrough copy](https://www.11ty.dev/docs/copy/) for `img/`, `.well-known/` and `xmit.toml`. Those go into the build unchanged. For example, `.well-known/matrix/client` contains JSON but has no file extension. This rule in [`xmit.toml`](https://github.com/xmit-dev/xmit.dev/blob/main/xmit.toml) tells xmit how to serve it.

```toml
[[headers]]
on = '^/\.well-known/matrix/'
name = "content-type"
value = "application/json"
```

Check the headers on the live site.

```sh
curl -I https://xmit.dev/.well-known/matrix/client
```

Look for `content-type: application/json`. You'll also see `access-control-allow-origin: *`. The first rule in `xmit.toml` adds it to every request under `/.well-known/`. Both rules apply to this file.

## Launching the site

We start with a clean copy of the repository so a deleted page can't linger in `dist/`. Our [deploy script](https://github.com/xmit-dev/xmit.dev/blob/main/package.json), `bun run deploy`, runs the build and calls `xmit xmit.dev`. The CLI picks up `dist/` automatically. With **Launch on upload** enabled, the new pages go live as soon as the upload finishes.

The [Pine Hill club site](https://pinehill.xmit.dev/) lives in the same repository. To publish it separately, our `deploy:pinehill` script passes `dist/examples/pine-hill/` to the CLI explicitly. The files at `xmit.dev/examples/pine-hill/` become the root of `pinehill.xmit.dev`.

Both scripts target our domains. For your own blog, start with the [small Eleventy project](/guides/blog-with-oncle-bob/). It leaves out our Matrix settings, security contact and other files specific to xmit.dev.
