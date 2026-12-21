---
title: Putting your website on your own domain
date: 2026-12-21
order: 3
description: Point a domain or subdomain at your existing xmit site, keep your free address and check DNS and HTTPS.
---

The Pine Hill Stargazers have already printed [pinehill.xmit.dev](https://pinehill.xmit.dev/) on their flyers. Let's give [the club's site](/guides/first-website/) a second address on our own domain. The flyers will still work, and each time we launch a change it'll appear at both addresses.

## Choose an address

You'll need a registered domain and access to its DNS settings, often at the company you bought it from. We'll call ours `example.org`. Substitute your own domain throughout.

There's already a website at `example.org`, so we'll use a subdomain, `sky.example.org`, and leave that website alone. You can also use `example.org` itself, the **root domain** or **apex**.

In [Admin](https://xmit.co/admin), find your site under **Sites**. Note which team owns it and click the site name. Keep this tab open.

## Point DNS at your team

Open [Setup DNS](https://xmit.co/docs#dns) in a second tab. Enter the full address you want, without `https://`, and select the team you just looked up. Under **Configure DNS**, xmit shows the exact records for that address and team.

You can add the records yourself or let your DNS provider fill them in if it supports automatic setup. Either way, leave unrelated records, including those for email, in place.

### By hand

Open the DNS settings for your domain and add the records for the address you chose.

- **For `sky.example.org`**, add both CNAME records, one for `sky` and one for `www.sky`. Point both at the team address xmit shows. Choose **DNS only** and leave CNAME flattening off so xmit can see the target.
- **For `example.org`**, add an ALIAS or ANAME at `@` (the root), a TXT record there to identify your team and a CNAME for `www`. On Cloudflare, use a DNS-only CNAME in place of the ALIAS. [Cloudflare flattens it automatically at the root](https://developers.cloudflare.com/dns/cname-flattening/set-up-cname-flattening/).

Why `www.sky`? xmit requests a certificate covering both names and redirects `www.sky.example.org` to `sky.example.org` by default.

### With automatic setup

Open [Publish a site](https://xmit.co/admin/new), enter the new address and select the same team. If xmit offers **Configure DNS with** your provider, click it and review the changes before approving. Otherwise, use the manual steps above. Once you're back on xmit, stop before **Create site**. We already have one.

## Add the address to your existing site

Go back to the site's tab. Under **Domains**, enter `sky.example.org` in **Hostname** and click **Map domain**. If you chose the root, enter `example.org` instead. Leave the free address in the list. There's nothing to upload or launch.

Leave **Domains** open while xmit checks both names. If the status doesn't update on its own, refresh the page. When you see **Certificate recorded**, open your new address over HTTPS. For us that's `https://sky.example.org`. Check that you see the same page as at your free address. Try the `www` version too. You should land back on the address you mapped.

## If it doesn't work

- **Can't map the domain?** Check the team in **Setup DNS** and compare the records with your provider's. DNS changes can take time to reach xmit. Try **Map domain** again once they've taken effect.
- **Mapped, but HTTPS isn't working?** If **Domains** shows which hostname failed the check, start there. Make sure both names point to xmit, including the `www` name. xmit retries automatically while DNS changes take effect. If issuance has paused, fix the problem first, then click **Resume certificate issuance**.
