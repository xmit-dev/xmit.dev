---
title: Sign in with your website using IndieAuth
date: 2026-12-21
order: 12
description: Try signing in with your home page, choose what profile details to share and revoke an app's access.
---

Mina keeps her [observing log](/guides/blog-with-oncle-bob/) at `https://mina.example.org/`. When an app supports IndieAuth, she can sign in by giving it that address and confirming on xmit. Let's try it with your own site. IndieAuth is on by default.

## Pick an address

Use the full HTTPS address of your public home page, ending in `/`. A free xmit address works too. Skip private previews and individual posts like `/posts/orion/`. If several domains point to your site, stick with one. An app can treat each address as a separate account.

**Anyone on the team that owns the site can sign in as that site.** That makes sense for the [Pine Hill Stargazers](/guides/first-website/) sharing a club account. For a personal login, open [Admin](https://xmit.co/admin), find your site's team and check that you're the only person listed under **Members**.

## Try a sign-in

1. Open [IndieLogin](https://indielogin.com/). Under **Try it!**, enter your home page address and click **Sign In**.
2. On `xmit.co`, click **Sign in to continue** if prompted and use your passkey. If you're in the wrong account, choose **Sign in with another passkey**.
3. Check that the request names `indielogin.com` and your site. The demo asks for `profile`, which includes your URL and any display name and photo you've configured. Click **Allow access** if you're happy to share those details. Otherwise click **Cancel**.
4. Back on IndieLogin, check that the success page shows the address you entered.

Other apps may only ask xmit to confirm you own the site. In that case the button says **Continue**.

## Add a name or photo

In [Admin](https://xmit.co/admin), click your site. Under **Publishing history** → **Launches**, click **Files** on the row marked **Live**. Open **Site config** → **IndieAuth**.

Leave **Enable IndieAuth** checked. Fill in **Display name** and **Profile photo URL** if you like. Use a full address for the photo. **Email address** is optional too. An app needs the separate `email` permission to receive it.

Click **Save**, then **Launch**. The next time you approve a request, xmit uses the live site's profile. The demo shows only your address even if you supply a name.

If you publish from your computer, keep the same [IndieAuth settings](https://xmit.co/docs?configTab=indieauth#config) in the files you upload. For example, Mina puts this in `xmit.toml` alongside `index.html`.

```toml
[indieauth]
name = "Mina"
photo = "https://mina.example.org/me.jpg"
```

## Revoke access or turn off IndieAuth

Return to your site's settings in [Admin](https://xmit.co/admin). Under **IndieAuth connections**, find `https://indielogin.com/id`, check the permissions and click **Revoke**. Confirm and check that the entry disappears. This invalidates that access token. Sign out of the app separately if it has its own session. A simple sign-in without permissions leaves no token to revoke.

To prevent future sign-ins, uncheck **Enable IndieAuth** in **Site config** → **IndieAuth**, then **Save** and **Launch**. In `xmit.toml`, the equivalent is `disable = true` under `[indieauth]`.
