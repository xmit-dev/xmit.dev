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

We rewrote xmitd, the daemon that serves your sites, from Go to Rust. We also moved its catalog from etcd to [Flower](https://github.com/ipsomachina/flower), with a replica on each of our three edge servers. Sites, uploads, and launches now have their own typed collections. An upload points to a bundle of files in Garage, our object store. A launch records which upload you chose. Relaunching yesterday's page reuses its original bundle, photos and all.

That split shows up in the editor. Clicking a folder fetches its directory listing. Clicking `index.html` fetches the text of that file from the selected upload. FastDNS, our DNS service, moved its records from object storage into Flower too. We tested it by writing a record through one server, reading it over both HTTP and DNS on all three, then deleting it through another.

Before switching traffic, we ran the same requests through the Go and Rust gateways. Across 593 HTTP checks, the status codes, redirects, and successful response bodies matched. At cutover, all 30,543 persistent etcd records matched their copies in Flower byte for byte. We then converted the catalog to typed collections while writes continued. We also stopped the Flower leader, committed a write through the two remaining servers, and verified that the returning server caught up.

The browser, Oncle Bob, and the xmit CLI all publish to the same sites. You can keep deploying from CI and still open the editor when you spot a typo. [Choose a publishing method](https://xmit.co/docs)
