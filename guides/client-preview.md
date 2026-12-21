---
title: Sharing a work in progress with a client
date: 2026-12-21
order: 9
section: Running your site
description: Give a client a password and a stable address for review while visitors keep seeing the current site.
---

We've rewritten the directions to Pine Hill. The astronomy club wants to try them on a phone, starting at the library and walking up to the green gate, before we update the public site.

If the reviewer is already on your xmit team, open the site in [Admin](https://xmit.co/admin), go to **Publishing history** → **Uploads** and copy the **Preview** link beside the upload. A teammate can sign in to see that exact version, even after you make more edits.

For someone outside the team, we'll make a separate, password-protected copy for review. The client can visit it without an xmit account. Each time we launch a revision there, they can refresh the same page.

## Set a password before the first launch

1. Open [Publish a site](https://xmit.co/admin/new?deploy=zip). Type a new name like `pinehill-review`, pick an available free address and click **Create site**.
2. Click **Site settings**. Check the name at the top. A password applies to the whole site and every address mapped to it, so keep the public site separate.
3. Enter a password just for this review in **New site password**. Click **Set password** and look for **Password protection is enabled**.

## Publish the review copy

Click **Upload a ZIP**, then **Choose ZIP**. Select the [complete site ZIP](/guides/publish-zip/). You can practice with [our example](/examples/pine-hill.zip).

Click **Open preview**. Enter the site password if prompted. Check the directions, then return to xmit and click **Launch site**. This changes only the review site. If your pages link to the public site by its full address, change those links to paths like `/visit.html` so reviewers stay on the copy.

## See what the client will see

Open a fresh private browser window. Go straight to the page you want reviewed. For our example, that's `https://pinehill-review.xmit.dev/visit.html`. Use the address you picked above.

1. You should see **Private site**. If the directions appear immediately, check the address and password setting before sharing the link.
2. Enter the **Site password** and click **Unlock site**. You should land on **Plan your visit**. Follow the link home and check that you're still on the review site.
3. If you have a public site, open it in another tab. The old directions should still be there.

Share the review page's address and give the client the password separately. Anyone with both can see the whole review site. If xmit asks the client to sign in, check whether you sent the team's preview link by mistake.

## Revise and wrap up

For another round, open the review site in **Admin**, upload the revised ZIP and launch it there. Ask the client to reload the page.

Once they approve it, open the **public** site, check its name, and upload and launch the approved ZIP there. Verify the directions at the public address.

To end access to the review copy, set a new password on the review site. Reload the page in the window you unlocked earlier. It should ask for the new password. **Remove password** would make the review site public.
