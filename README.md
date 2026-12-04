# Science & Review Notes

The source for **sachinrnambiar.github.io**: a newspaper-style personal site built with Jekyll and published by GitHub Pages. (This README is not published on the site.)

---

## 1. Put the site online (one time)

1. Sign in to GitHub and create a **new repository** named exactly
   `sachinrnambiar.github.io` (public, no README, no .gitignore).
2. On the empty repository page, choose **uploading an existing file**.
3. Unzip the download on your computer, open the `srn-site` folder, select **everything inside it**
   (including the hidden `.gitignore` if your system shows it) and drag it into the upload area.
   Upload the *contents*, not the folder itself: `_config.yml` must end up at the top level of the repository.
4. Choose **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment*, set *Source* to **Deploy from a branch**,
   choose the **main** branch and the **/ (root)** folder, then **Save**.
6. After a minute or two the site is live at <https://sachinrnambiar.github.io>.
   The **Actions** tab shows each build; a red ✗ means a build failed, and selecting it shows why.

## 2. Write and publish a piece

Every piece is one Markdown file in the `_posts` folder, named

```
YYYY-MM-DD-short-title.md        e.g.  2026-12-10-listening-notes-blue-in-green.md
```

The easiest way is on GitHub itself: open `_posts`, choose **Add file → Create new file**, paste in a
template from the `_drafts` folder, fill it in, and commit. The site rebuilds in about a minute.

The block at the top of each file (between the `---` lines) describes the piece:

| Field | Required | What it does |
|---|---|---|
| `title` | yes | Headline |
| `section` | yes | One of `science`, `politics`, `opinion`, `music`, `culture`, `sports` |
| `dek` | recommended | The one-line summary in italics under the headline |
| `lead: true` | no | Makes this the front-page lead story (otherwise the newest piece leads) |
| `lead_image` | no | e.g. `/assets/photos/figure-1.png` — a picture at the top of the article |
| `lead_caption` | no | Caption under that picture |
| `lead_alt` | no | A description of the picture for screen readers |
| `score` | no | Sports scoreline, e.g. `Georgia 31 — 21 Auburn · Final` |
| `dateline` | no | Overrides "Athens, Ga." for this piece |

The **first paragraph** is what appears on the front page when a piece is the lead story, so make it
a good one.

**Templates.** The `_drafts` folder holds a template for each section. GitHub never publishes anything
in `_drafts`, so it is also a safe place to keep unfinished pieces.

## 3. Chemistry features

- **Equations** use double dollar signs (this is kramdown's syntax, which GitHub Pages uses):
  - inline, inside a sentence: `the constant $$B$$ is smaller`
  - display, on its own line with a blank line above and below: `$$E(J) = B\,J(J+1) \tag{1}$$`
  - they are rendered with KaTeX, which loads only on pages that contain math.
- **References** are footnotes. Write `...as reported earlier.[^smith]` in the text and, anywhere below,
  `[^smith]: A. Smith, *J. Chem. Phys.* **150**, 123 (2019).` They are numbered automatically and
  collected under *Notes & References* at the end of the article.
- **Pull quotes**: a quotation followed by `{: .pull}` on the next line:
  ```
  > Inside a droplet, a radical is cold, isolated, and still free to rotate.
  {: .pull}
  ```
- **Figures** inside an article: `![Description of the figure](/assets/photos/figure-2.png)`
  and an italic line under it for the caption.

## 4. Photographs

1. Upload image files to `assets/photos/` (JPEG, about 2000 px on the long side is plenty).
2. Add an entry for each to `_data/photos.yml` — instructions are at the top of that file.
   Newest first. Mark one `featured: true` to make it the *Photograph of the Week*.
3. **Privacy:** phone and camera photos often carry GPS coordinates in their metadata. Remove location
   data before uploading if you don't want it public (on a Mac, Preview → Tools → Show Inspector → GPS →
   Remove Location Info; on iPhone, tap *Options* in the share sheet and turn off *Location*).

## 4b. NY Strip (puzzle screenshots)

Each strip is one update: the day's puzzle panels with an optional one-line caption. The NY Strip page
shows every panel in a Cover Flow-style carousel (newest first); the newest strip also appears on the front page.
For a consistent look, keep panels the same shape: 1000 × 1250 px (4:5 portrait).

1. Upload the screenshots to `assets/nystrip/` (name them by date, e.g. `2026-12-04-wordle.png`).
2. Add a strip at the **top** of `_data/nystrip.yml` (instructions are at the top of that file;
   delete the `[]` line when you add the first one). Up to four panels reads best.
3. Post strips after the puzzle day has passed, so the answers aren't spoiled.

## 5. Site-wide settings

`_config.yml` holds the name, tagline, byline, dateline and web address. `_data/sections.yml` and
`_data/navigation.yml` hold the sections and the menu. Colors and type are in `assets/css/site.css`
(the paper color is `--paper` at the top).

**Custom domain later:** buy a domain, add it under **Settings → Pages → Custom domain**, follow
GitHub's DNS instructions, then change `url:` in `_config.yml` to the new address.

## 6. Before you publish — please review

- **The sample article** (`_posts/2026-12-04-what-a-molecule-does-at-0-4-kelvin.md`) was drafted for you
  in your voice. Check the physics and the two references against the originals, and rewrite it as your
  own (or move it to `_drafts` to keep it unpublished).
- **About page** (`about.md`) — check the wording and add contact links where indicated.
- The tagline uses "Ph.D."; adjust `tagline:` in `_config.yml` if you launch before the degree is conferred.

## Optional: preview on your own computer

With Ruby installed: `bundle install`, then `bundle exec jekyll serve`, then open <http://localhost:4000>.
Add `--drafts` to see the pieces in `_drafts` as well.
