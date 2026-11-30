# v1.0.2
## 11/30/2026

1. [](#improved)
    * Set theme compatibility and dependency requirements exclusively to **Grav 2.0** (`>=2.0.0`) in `blueprints.yaml` and `README.md`.
    * Replace `images/avatar-default.png` with custom original monochrome line-art portrait artwork and remove third-party Freepik/Magnific attribution notices from `LICENSE`, `README.md`, and `blueprints/pages/swiss_home.yaml`.
    * Replace `hello@johndoe.dev` with `hello@example.com` in `demo-pages/01.home/swiss_home.md`.

# v1.0.1
## 11/29/2026

1. [](#improved)
    * Default `contact_email` to empty across blueprints, Twig templates, and JavaScript, hiding the inquiry modal trigger, copy-email button, and empty `mailto:` social links when no contact email is configured.
    * Switch child blog post discovery in Latest Articles from `page.children.visible` to `page.children.published.ofType('item')` so unnumbered child post folders appear automatically.
    * Default global footer copyright to the current year and site title when unset (or empty when cleared), support inline HTML links (`<a>`) and `{year}` / `{site_title}` placeholders, and remove placeholder default social links.
    * Make the inquiry modal heading, intro copy, and message placeholder configurable page options in `blueprints/pages/swiss_home.yaml`.
    * Add top site navigation to `default.html.twig`, `item.html.twig`, and `error.html.twig`, and suppress self-referencing "Back to Home" links when the home page uses `default.html.twig`.
    * Change default Selected Works thumbnail preview fallback from `jakarta_noir` to the neutral `editorial_grid` style.
    * Render full Markdown/HTML formatting inside the Article Reader Modal.
    * Include the SIL Open Font License text (`fonts/OFL.txt`) and document Freepik (Magnific) attribution and redistribution terms in `LICENSE` and `README.md`.
    * Update repository URLs to `https://github.com/ikrimabaskoro/grav-theme-pure-swiss-paper` and fix `bin/grav clearcache` and **Tools -> Direct Install** instructions in `README.md`.

# v1.0.0
## 11/28/2026

1. [](#new)
    * Initial public release of the **Pure Swiss Paper** Grav CMS theme.
    * Implemented responsive Desktop Split-Column (`>= 960px`) and Mobile Centered (`< 960px`) layouts with locked Swiss Paper visual styling (`#FFFFFF` light-locked canvas via `color-scheme: only light`).
    * Unified Profile, Bio & Connect configuration into **Pages -> Home** and kept global Footer Copyright & Credit in **Themes -> Pure Swiss Paper**.
    * Bundled self-hosted `Inter` WOFF2 font files locally in `fonts/` and default monochrome vector avatar in `images/`.
