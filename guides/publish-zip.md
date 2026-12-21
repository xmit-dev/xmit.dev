---
title: From an AI-generated ZIP to a live website
date: 2026-12-21
order: 2
section: Getting started
description: Get a complete static site from an AI assistant, try a sample ZIP, check a private preview and publish updates on xmit.
---

An AI assistant just built you a site. How do you get it out of the chat and onto the web?

We'll use a ZIP containing the finished pages. Have a look at [pinehill.xmit.dev](https://pinehill.xmit.dev/), a two-page site for a fictional astronomy club. You can [download the exact ZIP](/examples/pine-hill.zip) and publish a copy at your own address.

## Ask for a site you can publish

If your assistant can create downloadable files, describe your site and add a request like this one.

> Make a website for the Pine Hill Stargazers. Invite people to the green gate on Pine Hill at 8 pm on the first Friday of each month. Add a second page called “Plan your visit” with directions and a link back home.
>
> Give me a downloadable ZIP of the complete static site. Build it first if necessary. Put index.html at the top level and include all the styles, scripts and images. Check that the links work on a phone and a desktop. The site must work without a server-side app. Leave out passwords, API keys, .env, .git and node_modules. Keep the ZIP under 100 MB.

You can also find a reusable prompt under **Ask your AI agent for a ZIP** on xmit's publishing page. If you got a single block of HTML instead, [paste it into the browser editor](/guides/first-website/).

## Check the ZIP

Look inside before uploading. Here's everything in our example.

```text
index.html
visit.html
style.css
night.svg
```

The home page is `index.html`. It's fine if one folder wraps the whole site. If you see a project with `src`, `package.json` and build instructions, ask for **just the files from the finished build**. Check that everything in the ZIP is suitable for public viewing.

## Publish the site

1. Open [Publish a site](https://xmit.co/admin/new?deploy=zip). Sign up or sign in with a passkey. Create a team if prompted.
2. Type a short name, pick an available free address and click **Create site**.
3. Choose **ZIP upload**, then drop the ZIP onto the page or click **Choose ZIP**. Keep the archive zipped. This saves a private draft.
4. Click **Open preview**. With our example, look for the moon over the observatory, follow **Plan your visit** and use the link back to the home page. Try the same checks with a narrow browser window.
5. Return to xmit and click **Launch site**. Open the public address you picked in step 2. That's the link to share.

If the preview is missing a picture or a page, check the spelling and capitalization of the filename in the ZIP against the link in the HTML. Get a corrected ZIP and click **Choose a different ZIP** to try again.

## Change the meeting time

Keep a copy of the ZIP you launched. Give it to the assistant with your next request.

> Change the meeting time to 9 pm. Return a new ZIP of the whole site, including every unchanged file.

**Each ZIP replaces the entire site.** If the new ZIP only contains `index.html`, you'll lose the other page, the stylesheet and the picture from the new version. Include any changes you made in the browser editor, too. xmit checks the files and only transfers the content it needs.

Check the preview carefully. For up to ten minutes after a launch, the public site can still serve missing files from a previous launch. The preview shows just the files in your ZIP.

Click **Publish another ZIP**, or open [Admin](https://xmit.co/admin), choose the existing site and click **Upload a ZIP**. Check for **9 pm** in the preview and **8 pm** on the live site. Launch when you're ready.

Need someone else's approval first? [Share a password-protected copy](/guides/client-preview/). If you spot a mistake after launch, you can [put the previous version back online](/guides/rollback/).
