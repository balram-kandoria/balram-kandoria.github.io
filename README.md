# balram-kandoria.github.io

Personal site, built with Jekyll on the [AcademicPages](https://github.com/academicpages/academicpages.github.io) template. Pushing to `main` builds and deploys it through `.github/workflows/jekyll.yml`.

## Where things live

| To change | Edit |
|---|---|
| Name, sidebar bio, contact links | `_config.yml` (`author:` block) |
| Header navigation | `_data/navigation.yml` |
| Home page text | `_pages/about.md` |
| Home research highlights | `_data/highlights.yml` |
| Home news list | `_data/news.yml` (newest first) |
| Papers, reports, patents | one file per entry in `_publications/` (`category`: `conferences`, `reports`, or `patents`) |
| Projects | one file per project in `_portfolio/` (`group` and `order` control placement) |
| Experience timeline (roles, rotations, education) | `_data/experience.yml`; filter chips are in `_pages/experience.md` front matter |
| Coursework, presentations, service, awards, skills | `_pages/experience.md` |
| CV PDF | `files/CV_Kandoria.pdf` (web copy, phone number removed) |
| Images | `images/research/`, `images/projects/`, `images/profile.jpg` |
| Timeline logos | `images/logos/<name>.png` (160×160, transparent), referenced by `logo:` in `_data/experience.yml` |
| Site-specific styles | `_sass/layout/_custom.scss` |

### Adding a paper

Copy an existing file in `_publications/`, then update `title`, `date`, `venue`, `authors` (wrap your name in `<b>…</b>`), `thumbnail`, `links`, and `citation`. Thumbnails are 640×480 images in `images/research/`.

## Local preview

Requires Docker.

```bash
docker compose build
# main.min.js is built by CI; generate it once locally for the preview:
npx uglify-js assets/js/plugins/jquery.greedy-navigation.js assets/js/_main.js assets/js/theme.js -c -m -o assets/js/main.min.js
docker compose run --rm -p 4000:4000 jekyll-site bundle exec jekyll serve -H 0.0.0.0 --config _config.yml,_config_docker.yml
```

Then open http://localhost:4000.

## First deploy

In the GitHub repository settings, under **Pages → Build and deployment**, set **Source** to **GitHub Actions**.
