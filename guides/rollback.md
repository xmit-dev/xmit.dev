---
title: Rolling back a launch and recovering your files
date: 2026-12-21
order: 8
section: Running your site
description: Restore a working version in the browser, then download two uploads and find out what changed.
---

An hour before the Pine Hill Stargazers meet, someone tells us that **Plan your visit** leads to a 404. It worked before our last edit. Let's get the directions back online first. We can figure out what happened afterwards, even if we've lost the files on our computer.

## Find the last working version

Open [Admin](https://xmit.co/admin), choose your site and go to **Publishing history** → **Launches**. Each row has two numbers. An **upload** is a saved copy of the site. A **launch** records when we made one of those copies live.

Here's what happened on our [two-page site](/guides/publish-zip/).

- **Launch #2** used **Upload #4**. This row says **Live**. The link is broken.
- **Launch #1** used **Upload #2**. Click **Preview** on this row and try **Plan your visit**. We can see the directions again.

Note the upload number of the version that works. If a launch says **Upload unavailable**, try another preview.

## Put it back online

1. Switch to **Uploads** and find the number you just noted. For us that's **Upload #2**. Use **Older** if needed.
2. Click **Launch** on that row. This restores the whole site, including its images and any `xmit.toml` or `xmit.json`.
3. Check **Launches** again. Our new **Launch #3** is marked **Live** and points to **Upload #2**. Open the public address, reload and follow the link all the way to the directions.

The broken upload is still there. To [edit the restored version in the browser](/guides/first-website/), click **Files** on the **Live** row. **Browse and edit files** opens the latest upload, which may still have the broken link.

## Recover the files

Need just one file? Click **Files** beside the launch you want, select a file like `index.html` and click **Download**.

For the whole site, [install the xmit CLI](https://xmit.co/docs?deploy=cli#publish). If you haven't set a key on this computer, run `xmit set-key`. Create a [personal API key](https://xmit.co/admin/user#api-keys), paste it at the prompt and press **Enter**.

Start in an empty directory so you won't overwrite any local work. We'll download both versions into separate folders. Replace `club.example.org` with your site's hostname and use your own **upload numbers** after `@`.

```sh
xmit download club.example.org@2 working/
xmit download club.example.org@4 broken/
xmit preview working/
```

Open the address printed by the last command, check the page and press **Ctrl+C** in the terminal to stop the preview.

**Without an upload number, `xmit download` gets the latest upload.** In our example that's still #4 after the rollback. It could even be an unpublished draft.

## Fix the next launch

Compare `working/index.html` and `broken/index.html` in your editor. Our link changed from `visit.html` to `visits.html`. The file is still called `visit.html`.

Fix the link in the copy you normally publish. If you [deploy from GitHub](/guides/end-to-end/), fix it in the repository before the next deployment. The download contains exactly the files you uploaded. If you uploaded a build directory, you'll still need the original project to rebuild it.
