# Vedant Patil

[Visit the portfolio](https://vedant27-lab.github.io/) · [Experience](https://vedant27-lab.github.io/#experience) · [All projects](https://vedant27-lab.github.io/#projects) · [Live apps](https://vedant27-lab.github.io/#live) · [API docs](https://vedant27-lab.github.io/#apis) · [Résumé](https://vedant27-lab.github.io/resume.html)

A personal site about backend engineering and machine learning. Built with HTML, CSS, JavaScript, original SVG pixel art and local WOFF2 fonts. Dark mode is the default. The theme button remembers the visitor's choice in their browser.

## Run locally

Open `index.html` or serve the repository from a terminal.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). No package installation or build step is needed.

## Update the site

- Edit the introduction, experience, projects, credentials and contact links in `index.html`.
- Maintain each deployment URL once in the project article’s `.actions` block. The card and filter counts use those same links. Use `class="app"` for an interactive application, `class="api"` for hosted documentation and `class="repo"` for source. Remove an unavailable deployment link to remove it from its filter.
- Update the printable résumé in `resume.html`.
- Change the colors and responsive layout in `assets/site.css`.
- Navigation, theme switching and pointer interactions live in `assets/site.js`. Each project card links to an article by ID so a refresh works on static hosting.
- GitHub Pages serves the root of the default branch. For another static host, publish the same root directory without a build command and update the canonical URL.

Inter is distributed under the SIL Open Font License. Its license is included in `assets/`.
