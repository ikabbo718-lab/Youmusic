# My Music

Dark maroon and olive music app. React, TypeScript, Tailwind. Plays Audius (free) and YouTube (your own key).

## Put it online with GitHub (no terminal)

1. Upload every file from this folder to a GitHub repo. If folders will not upload, use Add file, Create new file, and type the full path (for example `src/pages/Home.tsx`).
2. Make sure `.github/workflows/deploy.yml` exists in the repo.
3. In the repo go to Settings, Pages, and set Source to GitHub Actions.
4. Open the Actions tab and wait for the green tick. Your site is at `https://YOUR-NAME.github.io/REPO-NAME/`.
5. On your phone open the link in Chrome, then menu, Add to Home screen.

## YouTube key

Open the app, tap the sliders icon at the top right, and paste your key in Settings. It stays on your phone and never goes into GitHub. In Google Cloud Console, restrict the key to your site address.

## Moving to Cloudflare Pages later

Connect the same repo. Build command `npm run build`, output folder `dist`. Nothing else changes.
