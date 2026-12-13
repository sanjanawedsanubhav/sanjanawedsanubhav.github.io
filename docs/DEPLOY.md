# Deploying to GitHub Pages

The site is a static export (`next build` → `out/`). The workflow `.github/workflows/deploy.yml`
builds and publishes it every time you push to `main`. It works out the right base path by itself, so the
same code works on `https://<user>.github.io/<repo>/`, on `https://<user>.github.io/`, and on a custom domain.

## 1. Prepare locally (once)

```bash
cd anubhav-weds-sanjana
npm install          # creates package-lock.json — commit it
npm run format       # normalise formatting so CI's format check passes
npm run validate     # format check + lint + typecheck + tests
npm run build        # optional: confirm out/ is produced
```

## 2. Create the repository and push

Create an empty repository on GitHub (no README / .gitignore), e.g. `anubhav-weds-sanjana`, then:

```bash
git init
git add .
git commit -m "feat: wedding invitation site"
git branch -M main
git remote add origin https://github.com/<your-user>/anubhav-weds-sanjana.git
git push -u origin main
```

## 3. Turn on Pages (once)

Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Then open the **Actions** tab: re-run "Deploy to GitHub Pages" if the first run happened before Pages was enabled.
When it finishes, the URL appears on the run summary, e.g. `https://<your-user>.github.io/anubhav-weds-sanjana/`.

| Page            | URL                                 |
| --------------- | ----------------------------------- |
| Invitation only | `…/anubhav-weds-sanjana/`           |
| Sangeet card    | `…/anubhav-weds-sanjana/sangeet/`   |
| Reception card  | `…/anubhav-weds-sanjana/reception/` |
| Both cards      | `…/anubhav-weds-sanjana/all/`       |

## 4. Custom domain (optional)

1. **Settings → Pages → Custom domain**: enter the domain and save. (With Actions deploys, GitHub stores it here; no `CNAME` file is needed.)
2. At your DNS provider:
   - subdomain (`www.example.com`): `CNAME` → `<your-user>.github.io`
   - apex (`example.com`): `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Tick **Enforce HTTPS** once the certificate is issued.
4. Optional: **Settings → Secrets and variables → Actions → Variables → New variable** `SITE_URL` = `https://example.com`
   so link previews (WhatsApp, iMessage) use the custom domain.
5. Re-run the deploy workflow. The base path becomes empty automatically.

## Everyday updates

Edit `src/constants/content.ts` (or anything else), commit, push to `main` — the site redeploys in ~2 minutes.
For larger changes, open a pull request: `ci.yml` checks formatting, lint, types, tests and the build first.

## Troubleshooting

| Symptom                                            | Fix                                                                                                           |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Deploy job: "Get Pages site failed" / 404 from API | Pages isn't enabled yet — step 3, then re-run the workflow                                                    |
| Page loads but has no styles or images             | You built locally with the wrong base path; let the workflow build it, or set `NEXT_PUBLIC_BASE_PATH=/<repo>` |
| CI fails on `format:check`                         | Run `npm run format` locally and commit                                                                       |
| `/sangeet` shows 404 but `/sangeet/` works         | GitHub Pages redirects to the trailing slash; share links with the slash                                      |
| Link previews show the old image                   | Messaging apps cache previews; try a new link like `…/?v=2`                                                   |
