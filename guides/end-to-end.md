---
title: Deploying a Vite app with GitHub Actions
date: 2026-12-21
order: 7
description: Build and upload a Vite app on each push to main, then preview and launch the exact upload you reviewed.
templateEngineOverride: md
---

Let's have GitHub build our Vite app and upload it to xmit each time we push to `main`. We'll review the first change before making it public. After that you can keep reviewing each upload or have xmit launch them automatically.

## Start with a working site

Follow the [Vite quick start](/guides/vite-quickstart/) to publish once from your computer. We'll use the same project and address here. The project needs `@xmit.co/xmit` in `devDependencies`, a `build` script and a `package-lock.json` checked into Git.

If your project is already on GitHub, skip to the next section. Otherwise, [create an empty GitHub repository](https://github.com/new) and copy its URL. In the new Vite project, check that `.gitignore` excludes `dist` and `node_modules`. Then run these commands, replacing the example URL with yours.

```sh
git init -b main
git add .
git status
git commit -m "Initial Vite app"
git remote add origin https://github.com/YOUR-USERNAME/hello.git
git push -u origin main
```

## Set up the first review

In [Admin](https://xmit.co/admin), open the site. Clear **Launch on upload** and click **Save settings** if it was checked. This applies to uploads from your computer too. The current launch stays live.

1. Click **Team API keys** on the site's page. A team key can deploy to every site that team owns. Give this one a name like `GitHub Actions for hello` so you can revoke it separately.
2. Click **Create key** and copy the key while it's visible.
3. In the GitHub repository, open **Settings** → **Secrets and variables** → **Actions**. [Add a repository secret](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets#creating-secrets-for-a-repository) named `XMIT_KEY` and paste the key as its value.

## Add the workflow

Create `.github/workflows/deploy.yml` at the root of your repository. Replace `stargazers.xmit.dev` with your site's hostname. If your default branch has a different name, change `main` too.

```yaml
name: Deploy to xmit

on:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: deploy-to-xmit

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
      - name: Upload to xmit
        run: npx xmit stargazers.xmit.dev dist/
        env:
          XMIT_KEY: ${{ secrets.XMIT_KEY }}
```

GitHub runs [checkout](https://github.com/actions/checkout) and [setup-node](https://github.com/actions/setup-node), then installs the versions in your lockfile. Only the upload step receives `XMIT_KEY`. Keep the key out of your source files and the Vite build.

## Follow one change all the way through

Change the `<title>` in `index.html` to something you'll recognize, say `Pine Hill Stargazers`. Commit it with the workflow and push to `main`.

```sh
git add index.html .github/workflows/deploy.yml
git commit -m "Update the page title and deploy through GitHub Actions"
git push
```

1. In GitHub's **Actions** tab, open the run for your commit. Expand **Upload to xmit** in the **deploy** job and note the upload number.
2. In your site's settings on xmit, open **Publishing history** → **Uploads**. Click **Preview** beside that number. Check the browser tab title. The public site should still have its old title.
3. Click **Launch** on the upload you checked, even if a newer one has arrived. Reload the public site and look for the new title.

Want each successful upload to go live immediately? Turn **Launch on upload** back on and click **Save settings**. Try another title change to check it.

If a change goes wrong, find the previous launch under **Launches**. Note its upload number, switch to **Uploads**, preview that version and launch it again. Fix or revert the change in Git too, or the next deployment could bring it back.
