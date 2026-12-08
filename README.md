# Philip Ndege portfolio

A static portfolio for Philip Ndege, UI/UX designer and front-end developer based in Nairobi, Kenya.

## Run locally

From the site folder, run:

```sh
python3 -m http.server 8080
```

Open http://localhost:8080. Deploy the folder to any static host with `index.html` as the entry point. There is no build step.

- `index.html` is the homepage with featured work and contact.
- `projects.html` is the filterable project catalogue.
- `about.html` and `education.html` cover background and education.
- `project-*.html` contains the project case studies.
- `css/styles.css` contains the shared design system and responsive layouts.
- `js/nav.js` enhances the mobile navigation and project filters.
- `js/contact.js` shows submission status for the contact form.
- `Images/` holds the portfolio assets, and `fonts/` holds the local fonts and their licenses.

The contact form posts to the original Formspree endpoint. All other site pages, styles, fonts, and scripts are served locally.
