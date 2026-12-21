---
title: Editing sites in the browser, with Rust and Flower underneath
date: 2026-12-13
---

You can now create a site on xmit.co, write its first page, and publish it without leaving your browser. The editor uses the same two steps as the rest of xmit. An **upload** saves a version of your files. A **launch** makes that version live. You can take your time getting a page right while visitors keep seeing the last version you launched.

## From a folder of photos to a page

Say you're putting your observing notes online. Choose **New site** under your team, pick a domain, and open the editor. There's an `index.html` ready to edit. If last night's picture is in `photos/moon.jpg`, drop the whole `photos` folder into the editor. It keeps the directory structure, so you can use that same path in your HTML. You can remove a stray photo from the queue and review any replacements before uploading.

The file browser and editor fill the window. Open `index.html` and try typing `figure>img+figcaption`, then press **Tab**. That's Emmet, built into our CodeMirror 6 editor. It gives you a figure with an image and an empty caption. Set the image’s `src` to `photos/moon.jpg`, write down what you saw, and press **⌘S** or **Ctrl+S** to save a new upload.

![The xmit file editor showing an observing log in index.html, with a photos folder on the left and preview and launch controls above.](/img/observing-log-editor.png)

Choose **Open preview** to check the page, then **Launch** when you're ready. Preview addresses now put the site number first and the upload number second. For example, `42-17.preview.xmit.co` opens upload 17 of site 42. The old dotted preview addresses have been retired. If you spot a mistake after launch, open **History** to see which upload each launch used. You can preview a retained upload and launch it again.

## What moved behind the editor

We rewrote xmitd, the daemon that serves your sites, from Go to Rust and moved its catalog from etcd to [Flower](https://github.com/ipsomachina/flower). Sites, uploads, and launches each have their own typed collection. The files themselves stay in Garage, our object store. Relaunching yesterday's page tells xmitd to serve its saved bundle again, photos and all.

The editor fetches just what you open. Clicking a folder loads its directory listing. Opening `index.html` loads that file from the upload you're browsing.

We also moved the records for our dynamic DNS service, [Let It Be Known](https://libk.org/), from object storage into Flower.

The browser, [Oncle Bob](https://onclebob.com/), and the xmit CLI all publish to the same sites. You can keep deploying from CI and still open the editor when you spot a typo. [Choose a publishing method](https://xmit.co/docs#publish)
