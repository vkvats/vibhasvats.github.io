# vkvats.github.io

Personal academic website. Built with [Astro](https://astro.build) and hosted on GitHub Pages.

Live site: https://vkvats.github.io

## Running it locally

You need Node.js 20 or newer.

```bash
npm install      # first time only
npm run dev      # start dev server at http://localhost:4321
npm run build    # build the site into dist/
npm run preview  # preview the built site
```

The dev server reloads automatically when you save a file.

## How the site is organized

```
src/
  content/        content you edit (markdown files)
  pages/          one file = one page (or set of pages)
  components/     small reusable pieces (cards, navbar, footer)
  layouts/        page shell used by every page
  styles/         global.css
  data/           scholar.json
public/           files served as-is (images, PDFs, bib files)
```

Most of the time you only edit files in `src/content/` and `public/`.

## Adding content

All content lives in `src/content/`, split into five folders. Each folder
has a `_template.md` file. To add something new, copy the template, rename
it, and fill it in. Files starting with `_` are ignored by the build, so
templates never show up on the site.

The fields allowed in each file are defined in `src/content/config.ts`.
If you use a field that isn't listed there, or leave out a required one,
the build fails with an error telling you which file is wrong.

### Publications (`src/content/publications/`)

Naming: `YEAR-shortname.md`, for example `2024-gc-mvsnet.md`.

Required fields: `title`, `authors`, `year`.
Optional: `venue`, `summary`, `type`, `selected`, `tags`, `links`.

- `type` must be one of: `conference`, `journal`, `workshop`, `preprint`,
  `thesis`, `other`. Use the one that matches where the paper actually
  appeared, not where it was submitted.
- `selected: true` puts the paper on the homepage. Use lowercase `true`
  or `false`.
- `year` should be the year the paper was published at its venue. For a
  paper posted to arXiv one year and presented the next, use the venue year.

### Projects (`src/content/projects/`)

Each project also gets its own page at `/projects/<filename>`. Whatever you
write below the `---` block becomes the body of that page.

`relatedPublications` takes a list of publication slugs (the filename
without `.md`). Matching papers show up at the bottom of the project page.

### News (`src/content/news/`)

Short updates shown on the homepage. Needs a `date` and a `title`.

### Work (`src/content/work/`)

Jobs and internships, shown on `/work`. Uses `start` and `end` in
`YYYY-MM` format. Use `"Present"` for `end` if it's ongoing.

### Research themes (`src/content/research_themes/`)

Groups your work into topic areas at `/research`. Each theme gets its own
page. The `tags` field is what links a theme to matching publications and
projects, so tags must be spelled the same way in both places.

## Files in `public/`

Anything here is served exactly as-is, at the same path.

- `public/files/cv.pdf` — the CV. The `/cv` page embeds and links to this
  file, so replacing it updates the site. Keep the filename the same.
- `public/bib/` — BibTeX files. A publication links to one with
  `bibtex: "/bib/name.bib"`. Name these to match the publication year.
- `public/images/` — images. Reference them as `/images/name.png`.

## Google Scholar numbers

`src/data/scholar.json` holds the citation count, h-index, and i10-index
shown on the site. These are **not** fetched automatically. Update the
numbers and the `last_updated` date by hand every few months.

## Deploying

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages. There's nothing to do by hand.

If the site doesn't update after a push, check the Actions tab on GitHub for
a failed build. The most common cause is a content file with a bad field
name or a missing required field.

Always run `npm run build` locally before pushing. It catches the same
errors the workflow would, without the wait.

## Notes for future edits

- Filenames in `src/content/` are used to build URLs for projects and
  research themes. Renaming a file changes its URL and breaks old links.
  Publications don't have individual pages yet, so their filenames are
  safe to rename for now.
- `src/pages/teaching/index.astro` is still a placeholder.
- Adding a new field to a content type means editing
  `src/content/config.ts` first, otherwise the build rejects it.