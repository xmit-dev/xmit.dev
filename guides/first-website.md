---
title: Your first website, entirely in the browser
date: 2026-12-21
order: 1
section: Getting started
description: Make a page on a free xmit address, add a picture, preview it privately and undo a change after launch.
---

The Pine Hill Stargazers need a page that tells people where to meet on Friday. We'd like to put the address on a flyer today, even if the meeting time changes tomorrow.

We'll do the whole thing in a browser. You can use our example or write about something of your own.

## Pick a free address

1. Open [Publish a site](https://xmit.co/admin/new?deploy=browser). Click **Sign up** to create a passkey, or **Sign in** if you already have one.
2. If xmit asks you to create a team, give it a name and click **Create team**. A team can be just you.
3. Type a short name of your own. Pick an available suggestion ending in `.xmit.dev` or `.madethis.site`. We've used [pinehill.xmit.dev](https://pinehill.xmit.dev/) for the club's two-page site.
4. Click **Create site**. Choose **Browser editor** and click **Open editor**.

## Write the invitation

The editor opens with a sample `index.html`. This is the file visitors see when they open your address. Replace its contents with the following HTML.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Pine Hill Stargazers</title>
  </head>
  <body>
    <h1>Pine Hill Stargazers</h1>
    <p>Join us on the first Friday of each month at <strong>8 pm</strong>.</p>
    <p>Meet by the green gate at the top of Pine Hill.</p>
  </body>
</html>
```

Click **Save** or press **Ctrl+S** (**⌘S** on a Mac). You've made your first **upload**, a saved version of the site. Click **Preview**. You should see the invitation with **8 pm** in bold. Only your team can open this preview.

## Add a picture

Pick a photo you want to share, or <a href="/examples/pine-hill/night.svg" download>download our illustration</a>.

![A crescent moon above the observatory on Pine Hill](/examples/pine-hill/night.svg)

Return to the editor. In **Files**, check you're at **Site root**, next to `index.html`. Drop the picture there or click **choose files**. Check the filename in the queue, then click **Upload**.

Open `index.html` and add this line just below `</h1>`.

```html
<img src="night.svg" width="300" alt="Moon over Pine Hill">
```

If you used your own photo, change `src` to its exact filename, including capitals and the extension. Describe it in `alt` for people who can't see the picture.

**Save** and click **Preview** again. Each upload has its own preview address, so refreshing the first tab will still show the page without the picture.

![The xmit editor with index.html and night.svg in Files, and Preview, Launch and History above the invitation.](/img/first-website-editor.png)

## Launch, change your mind, change it back

Click **Launch**. Open your chosen address in a private window to see what visitors see. That's the address to print on the flyer.

Now change `8 pm` to `9 pm` and save. Check the new preview and reload the public page. The preview says **9 pm** and the public page still says **8 pm**. Launch the change and reload the public page again.

Suppose the club votes to stick with **8 pm** after all.

1. Open **History** in the editor. Under **Launches**, find the first launch and note its **upload** number.
2. Switch to **Uploads** and click **Preview** beside that number. Check for the picture and **8 pm**.
3. Click **Open files** on that row. In the editor, click **Launch** and reload the public page.

That's a [rollback](/guides/rollback/). The editor now has the earlier version open, and the later upload is still in your history.

You can now [take questions by email](/guides/contact-form/) or [add your own domain](/guides/custom-domain/) and keep the flyers.
