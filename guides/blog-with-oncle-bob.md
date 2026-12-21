---
title: "Start a blog without touching the terminal"
date: 2026-12-21
order: 5
section: Getting started
description: Download an Eleventy starter, write Markdown posts, preview them on your computer and publish to xmit with Oncle Bob.
---

Let's give the [Pine Hill Stargazers](/guides/first-website/) an observing
log with a page for each night. You write in a text editor.
[Eleventy](https://www.11ty.dev/) turns the entries into HTML and keeps
the home page up to date. Oncle Bob publishes the blog on xmit.

## Open the blog on your computer

1. Install [Oncle Bob](https://onclebob.com/) for macOS, Windows or Linux.
2. [Download the Eleventy blog](/examples/eleventy-blog.zip) and extract it
   into a folder of its own. This folder holds your original writing.
3. In Oncle Bob, click the open folder icon (**Import**) next to **Projects**.
   Choose the folder containing `package.json`, `index.md` and `posts`.
4. Click the play button next to **install**. Stay online while Bob
   downloads the tools. When it finishes, click play next to **start**.
5. In your browser, open the address Bob shows, usually `http://localhost:8080/`.
   You should see *Nights on Pine Hill* with links to two entries.
   Leave **start** running while you write.

## Write an entry

Open the three-dot menu beside **eleventy-blog** and choose **Manage files**.
Open `index.md` in a plain text editor, change the blog title and introduction,
and save. Check the home page in your browser.

In the `posts` folder, make a copy of `moon.md` called `orion.md`.
Replace the contents of the copy with the following text.

```markdown
---
title: "Three stars in a row"
date: 2026-12-20
---

Mina spotted **Orion’s Belt** first. We took turns
drawing the three stars without looking at the page.
```

Save and look at the home page again. *Three stars in a row* should be
first, since it has the latest date. Follow the link to `/posts/orion/`
and look for **Orion’s Belt** in bold. That's Markdown.

Give each new entry a short filename with a `.md` extension. Keeping
the filename the same lets you change the title without breaking links.
Replace the sample entries with your own before publishing.

## Give the blog an address

[Create a site on xmit](https://xmit.co/admin/new?deploy=onclebob).
Sign in or sign up with a passkey, and create a team if you need one.
Type a name, pick an available address ending in `.madethis.site`
or `.xmit.dev`, and click **Create site**.

Back in Bob, click the stop button beside **start** and open the project's
three-dot menu.

1. Choose **Configure**. Check that **Uploaded Directory** is `_site`.
   That's where Eleventy puts the finished pages. Leaving it blank
   would upload your whole project.
2. Click **+** beside **Sites**. Enter `Blog` as the **Name** and your
   new address without `https://` as the **Domain**. Use `xmit.co` as
   the **Hosting Provider** and click **Save**.
3. Click play next to **Blog**. If Bob opens **Settings**, click the
   key icon (**Request API Key**) beside `xmit.co`. In your browser,
   select your team under **Issue key for** and click **Approve key**.
   Return to Bob and click **Save**.

Bob builds and uploads the blog. If **Launch on upload** is off,
open **Uploads** in your site's [settings on xmit](https://xmit.co/admin)
and click **Launch** on the new upload. Visit your site on your phone
and open an entry.

Next time, use **start** to preview your writing and **Blog** to publish it.
If you rename or remove an entry, stop **start** and move the generated
`_site` folder out of the project before publishing. Eleventy will rebuild
it from scratch, leaving out the old page.

Keep a backup of your project folder. You can [add your own domain](/guides/custom-domain/)
later and keep [publishing from Bob](https://xmit.co/docs?deploy=onclebob#publish).

Curious how we use Eleventy for this site? See [how we publish xmit.dev](/guides/how-we-publish/).
