---
title: Find and fix broken links with Analytics
date: 2026-12-21
order: 10
section: Running your site
description: Find pages returning 404, see where the requests came from and fix a link that still appears on a printed flyer.
---

The Pine Hill Stargazers moved their directions to `/visit.html`. We fixed the link on the home page, but the flyers at the library still send people to `/directions`. Let's see how often people try the old address and get them to the green gate.

To follow along, [publish a copy of the club site](/guides/publish-zip/) and visit `/directions` on your own public address. You should get **404 Not Found**. xmit counts requests to the live site. Private previews stay out of [Analytics](/posts/analytics/).

## Find the missing pages

Sign in and [open the 404 report](https://xmit.co/analytics?granularity=none&groupBy=path%2Creferer&filters=%5B%7B%22column%22%3A%22status%22%2C%22in%22%3A%5B%22404%22%5D%7D%5D&view=table). It starts with all your sites selected. Expand **Sites**, click **None**, tick your site and click **Run query**.

To build the same report yourself in [Analytics](https://xmit.co/analytics), select your site and follow these steps.

1. Choose **Last 7 days** under **Range**, **None (totals only)** under **Granularity** and **Hits (request count)** under **Metric**.
2. Click **+ Add filter**. Choose **HTTP Status**, leave **includes** selected, type `404` and press **Enter**.
3. Under **Group by**, tick **Path** and **Referrer**. Click **Run query**, then **Table**.

Look for `/directions` in the **Path** column. Each row counts requests for that path from one **Referrer**. The referrer can point you to a page that still links to the old address. You'll often see *empty*, especially if you typed the address yourself.

If your test request hasn't appeared yet, give it a moment and run the query again.

## Fix the link

If you control the page with the broken link, edit it to point straight to the right place. For those flyers, we'll add one redirect.

1. In [Admin](https://xmit.co/admin), open your site. Under **Publishing history** → **Launches**, click **Files** on the **Live** row. That way you won't accidentally publish someone else's draft.
2. In **Files**, choose **Site config** → **Redirects** → **Add redirect**.
3. Set **Path pattern** to `^/directions$` and **Destination** to `/visit.html`. Leave **Permanent redirect (301)** unchecked for a temporary redirect (307).
4. Click **Save**, then **Preview**. In the preview tab, change the path to `/directions?from=flyer`. You should land on **Plan your visit** at `/visit.html?from=flyer`.

The `^` and `$` match the beginning and end of the path. Try `/directions-extra` in the same preview. That should still give a 404. Leave genuinely missing pages that way so you can spot the next broken link. An [SPA fallback](/guides/spa-routing/) can hide these misses by returning a successful response.

## Check the live site

Click **Launch** and try the flyer address on the live site. If you publish by ZIP, include the updated `xmit.toml` or `xmit.json` in your next ZIP so the redirect stays in place.

In Analytics, replace the **HTTP Status** filter with **Path includes** `/directions`. Under **Group by**, select only **HTTP Status** and run the query again. You'll see old 404s alongside new 307s until the older requests fall outside the selected range.

If you're [moving the whole site](/guides/moving-sites/), one rule can send all the unchanged paths to the new domain.
