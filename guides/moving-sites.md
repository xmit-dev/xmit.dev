---
title: Moving a website without breaking old URLs
date: 2026-12-21
order: 11
section: Running your site
description: Move to a new domain, keep deep links and query strings working, and test redirects before making them permanent.
---

The Pine Hill Stargazers are moving from `club.example.org` to `sky.example.org`. We'd like our old links to keep working, even the one on last year's flyer for a page we've since renamed.

## One site or two?

If you're happy for both addresses to stay in use, [map the second domain to the same site](/guides/custom-domain/). Each address will serve the same files and visitors will keep the address they used.

We want the browser to switch to `sky.example.org`. For that we'll use **two sites**. The new one serves the pages. The old one sends visitors to the new address. xmit's [redirect rules](https://xmit.co/docs?configTab=redirects#config) match paths on every domain mapped to a site. Putting the rules below on the destination site would send visitors round in circles.

## Get the new site ready

Publish the [club site](/guides/publish-zip/) at the new address first. Substitute your own domains throughout. Check the home page, `/visit.html` and `/night.svg` directly on the new domain. Update links in your pages that still use the old domain.

If the old site is on xmit, open it in [Admin](https://xmit.co/admin). Check that its **Domains** list contains only addresses you want to redirect. Click **Browse and edit files**.

If it's hosted elsewhere, [create a separate site](https://xmit.co/admin/new?deploy=browser) on a free address. Choose **Browser editor** → **Open editor**. You can try the redirects there before switching DNS.

## Send visitors to the right page

In **Files**, open **Site config** → **Source**. Add the following rules to `xmit.toml`. Keep any unrelated settings. If you're already using `xmit.json`, use **Settings** → **Redirects** to enter the same rules in order.

```toml
[[redirects]]
from = "^/directions$"
to = "https://sky.example.org/visit.html"

[[redirects]]
from = "^/(.*)$"
to = "https://sky.example.org/$1"
```

The first match wins. Put exceptions like `/directions` first. The last rule captures everything after the first slash in `(.*)` and puts it back with `$1`. xmit passes the query string along automatically.

Click **Save**, then **Preview**. You should land straight on the new home page. Return to the editor and click **Launch** when you're ready to try the temporary redirects.

## Test before making the move permanent

Open a few old links. If you're testing on a free address, use that in place of `club.example.org`. Check the address bar as well as the page.

- `club.example.org/` should take you to `sky.example.org/`.
- `club.example.org/night.svg` should still show the moon.
- `club.example.org/directions?from=flyer` should land on `sky.example.org/visit.html?from=flyer`.

To see the first response before the browser follows it, you can use a terminal.

```sh
curl -I 'https://club.example.org/directions?from=flyer'
```

Look for status **307** and a `Location` header pointing to `https://sky.example.org/visit.html?from=flyer`.

If you tested on a free address, [map the old domain](/guides/custom-domain/) to the site with the redirects and repeat the checks on the old domain.

Happy with the results? Add `permanent = true` below **each** `to` line, save and launch again. The same check should now return **301**. Browsers can remember permanent redirects, which is why we tested with temporary ones first.

Keep the old domain registered and its DNS pointing to xmit. Check the new site for [broken links](/guides/broken-links/) you may have missed. For an example with several old domains, see [how we moved pcarrier.com](/posts/pcarrier-com/).
