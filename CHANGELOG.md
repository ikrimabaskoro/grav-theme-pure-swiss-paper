# v1.1.2
## 12/04/2026

1. [](#improved)
    * Update the Homepage Article Preview Pop-Up (`templates/swiss_home.html.twig`) to display the article's `Card Summary` preview rather than the full article body so the modal acts as a clean teaser ahead of the **Open Full Article Page →** button.
    * Enforce `Short Card Summary / Excerpt` (`header.card_summary` in `blueprints/pages/item.yaml` and `.summary` in `blueprints/pages/swiss_home.yaml`) as a required Admin field, with automatic fallback to the opening excerpt of the article body when omitted in raw Markdown files.
    * Add Swiss Paper Markdown table styling (`table`, `thead`, `th`, `td` with `1px solid #E5E7EB` grid borders, header shading, and cell padding) to `.prose` and `.modal-article-body` in `css/pure-swiss-paper.css`.

# v1.1.1
## 12/03/2026

1. [](#new)
    * Add `head_extra` SEO & Google Site Name structured data block to `templates/swiss_home.html.twig`, outputting canonical URL, Open Graph (`og:site_name`, `og:title`, `og:description`, `og:url`), Twitter Card tags, and Schema.org JSON-LD (`WebSite` with `name` and `alternateName`, plus `Person` with `jobTitle` and `sameAs` social profiles).
2. [](#improved)
    * Update `<title>` formatting in `templates/partials/base.html.twig` so the homepage outputs `{Site Title} — {Role Subtitle}` directly instead of prefixing `Home — `, strengthening brand/personal name recognition in Google Search results.
    * Guard homepage fallback `<meta name="description">` output when `site.metadata.description` or `page.header.metadata.description` is already rendered by Grav's metadata partial to prevent duplicate meta description tags.

# v1.1.0
## 12/01/2026

1. [](#new)
    * Add `work_item` template (`templates/work_item.html.twig`, `templates/partials/work_detail.html.twig`) and `blueprints/pages/work_item.yaml` with dedicated portfolio metadata fields (`category`, `custom_category`, `tools`, `duration`, `client`, `platform`, `download_url`, `live_url`, `year`, `cover_image`, `gallery_media`, `subtitle`, `tags`, `seo_description`) and inline SVG spec icons.
    * Add multi-item media slider and fullscreen Lightbox Pop-Up (`templates/partials/work_detail.html.twig`, `js/pure-swiss-paper.js`, `css/pure-swiss-paper.css`) supporting uploaded images, local MP4/WebM/MOV videos, and external YouTube (standard, `youtu.be`, Shorts, embed) and Vimeo video embeds with thumbnail navigation, slide counter (`1 / N`), touch swipe, and keyboard controls.
    * Add `showcase` template (`templates/showcase.html.twig`) and `blueprints/pages/showcase.yaml` with category filter pills, URL `?tag=` query filtering (`#tag` active filter bar), and configurable display modes (`work` 3-column grid vs `article` horizontal list).
    * Add interactive `#tag` keyword pills on `work_item`, `item`, and the Article Reader Modal that link directly to filtered `/works?tag=...` and `/blog?tag=...` views.
    * Add category-matched **Related Works** and **Related Articles** (`More in {Category}`) 3-column sections at the bottom of `work_item` and `item` detail pages.
    * Add dedicated SEO head partials (`templates/partials/work_seo_head.html.twig` and `templates/partials/article_seo_head.html.twig`) generating canonical URLs, meta descriptions, dynamic keywords, Open Graph / Twitter Card tags, and JSON-LD Schema.org structured data (`CreativeWork`, `BlogPosting`, and `BreadcrumbList`).
    * Add **View More** links to **Selected Works** (bottom-right) and **Latest Articles** (top-right) on `swiss_home`, with configurable labels and destination URLs in `blueprints/pages/swiss_home.yaml`.
    * Add destination URL field (`url`) to manual **Latest Articles** items on `swiss_home`, surface child `/works` items into Selected Works and child `/blog` `item` pages into Latest Articles, and optionally merge manual Home entries into `/works` and `/blog` Showcase pages (`include_home_items`).
    * Bundle complete multi-page demo content in `demo-pages/02.works/` (`showcase.md` + 6 sample `work_item` projects) and `demo-pages/03.blog/` (`showcase.md` + 6 sample `item` articles) alongside `demo-pages/01.home/`.
2. [](#improved)
    * Redesign `work_item` detail layout into a clean single-column header and centered media slider paired below with a 2-column split (left: structured metadata spec card & action buttons; right: project lead, prose description & `#tag` pills).
    * Enhance global subpage top navigation (`templates/partials/nav.html.twig`) with the circular site avatar synced from `swiss_home`, active route states (`is-active`, `aria-current="page"`), and a unified `.swiss-subpage-shell` (`min-height: 100vh`) layout locking header and footer spacing across all subpages.
    * Add inline category badges to **Selected Works** and **Latest Articles** cards on `swiss_home`, render 3 uniform cards per row on `/works` (`aspect-ratio: 16 / 10.5`), and display cover image previews inside both the Selected Works Modal and Article Reader Modal.
    * Expand `blueprints/pages/item.yaml` and `templates/item.html.twig` with `custom_category`, `subtitle` lead paragraph, `cover_caption` (SEO alt text & figcaption), `author_name`, and Schema.org `BlogPosting` microdata.
    * Open `Visit Project →` in the same browser tab (`_self`) to match `Open Full Article Page →` behavior, and replace Twig 3-only `is string` checks with `is not iterable` for full Twig 2.x compatibility.

# v1.0.2
## 11/30/2026

1. [](#improved)
    * Set theme compatibility and dependency requirements exclusively to **Grav 2.0** (`>=2.0.0`) in `blueprints.yaml` and `README.md`.
    * Rename child blog card summary field from `header.summary` to `header.card_summary` in `blueprints/pages/item.yaml` and evaluate `child.summary(140)` lazily in `templates/swiss_home.html.twig` to avoid colliding with Grav's reserved `summary` page header.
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
