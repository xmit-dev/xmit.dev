---
title: Adding a contact form without a backend
date: 2026-12-21
order: 4
description: Use HTML and Form2Mail to get submissions by email, reply to visitors and send them to a thank-you page.
---

“Do I need to bring a telescope?” Let's give visitors to [our astronomy club's website](/guides/first-website/) a way to ask. We'll use a plain HTML form and have xmit email us the questions. You can follow along with any HTML page on xmit.

## Add the form

Open [Admin](https://xmit.co/admin) and choose your site. Under **Publishing history** → **Launches**, click **Files** on the row marked **Live**. This starts you from the version visitors see, even if you've rolled back a change.

Open `index.html`, paste the form just before `</body>` and click **Save**.

```html
<h2>Ask us a question</h2>
<form action="/contact" method="post">
  <p>
    <label>Your name
      <input name="name" autocomplete="name">
    </label>
  </p>
  <p>
    <label>Your email
      <input type="email" name="email" autocomplete="email" required>
    </label>
  </p>
  <p>
    <label>Question<br>
      <textarea name="message" rows="4" required></textarea>
    </label>
  </p>
  <button type="submit">Send</button>
</form>
```

The browser sends the form to `/contact`. We'll set up that address in xmit, so there's no `contact.html` to create.

## Thank the visitor

In **Files**, go to **Site root** and click **New file**. Name it `thank-you.html` and click **Create**. Paste this in and click **Save**.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Thank you!</title>
  </head>
  <body>
    <h1>Thank you!</h1>
    <p>We'll reply by email.</p>
    <a href="/">Back home</a>
  </body>
</html>
```

## Choose who gets the email

Under **Files**, choose **Site config** → **Form2Mail** → **Add form**.

- Set **Form action path** to `/contact`.
- In **Send to**, enter your own email address.
- Set **Redirect after submission** to `/thank-you`. xmit serves `thank-you.html` at that address.

Click **Save**. That's all the setup you need in the browser.

![The Form2Mail tab with the action path, recipient and thank-you redirect filled in.](/img/contact-form-settings.png)

If you normally upload a ZIP or deploy from your computer, keep both HTML files and the [Form2Mail rule](https://xmit.co/docs?configTab=form2mail#config) in your local copy too. Otherwise the next upload will undo your edits. Here's the same rule in `xmit.toml`, alongside `index.html`. Replace `you@example.com` with your own address.

```toml
[[forms]]
from = "/contact"
to = "you@example.com"
then = "/thank-you"
```

## Try it

Click **Preview** and send yourself a question. **The hosted preview sends real email.**

You should land on the thank-you page. Check your inbox for the question and click **Reply**. xmit uses the `message` field for the body and sets `Reply-To` to the address the visitor entered in the `email` field.

- If you get **405 Method Not Allowed**, check that the form's `action` matches the saved rule exactly. Even `/contact/` and `/contact` are different paths.
- If you're testing locally with `xmit preview`, look in your terminal for the message. The CLI only prints it.

Once you're happy with the result, return to the editor and click **Launch**.
