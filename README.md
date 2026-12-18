# Lab website

Static site for GitHub Pages. No build step.

## Publish
1. Create a GitHub repo. For a personal/org site name it `<username>.github.io`; otherwise any name works.
2. Upload all files in this folder to the repo root (or `git push`).
3. Repo **Settings > Pages > Build and deployment**: Source = "Deploy from a branch", Branch = `main`, folder = `/ (root)`.
4. Your site appears at `https://<username>.github.io/` (or `/<repo-name>/`) within a minute or two.

## Edit
- Replace "Lab Name", the placeholder text, and the `your-username` / email links in each `.html` file.
- Add or edit people in `people.js` (name, role, bio, links). Anyone with a `bio` gets their own page at `person.html?id=their-id`.
- Add a publication by copying a `<li class="pub">` block in `publications.html`.
- Add news by copying an `<li>` in `news.html`.
- Colors and fonts are variables at the top of `style.css`.
