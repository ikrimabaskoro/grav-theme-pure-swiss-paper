# Pure Swiss Paper Theme for Grav CMS

A responsive, minimalist-clean, ultra-crisp personal portfolio, case study showcase, and blogging theme built for **Creative Vibe Coders**, designers, and independent developers on **Grav CMS 2.0**.

![Pure Swiss Paper Preview](screenshot.jpg)

## Overview

**Pure Swiss Paper** embraces Swiss editorial grid discipline: a pure `#FFFFFF` paper canvas, `1px solid #E5E7EB` hairline borders, high-contrast `#111827` typography, self-hosted `Inter` WOFF2 fonts, and zero external CSS/JS framework bloat. Every section—from your homepage profile, **Selected Works**, **Work History**, and **Latest Articles** to standalone **`/works` Showcase Directories**, **`work_item` Case Studies**, and **`/blog` Editorial Indexes**—is managed visually through structured tabs in the **Grav Admin Panel**.

---

## Features

- **Locked Light-Mode Swiss Paper Aesthetic**: Enforces `<meta name="color-scheme" content="only light">` and `#FFFFFF` surfaces so mobile browsers and OS-level dark modes never invert your carefully calibrated palette.
- **Responsive Desktop Split & Mobile Editorial Layouts**:
  - **Desktop (`>= 960px`)**: Balanced two-column split layout with your profile hero, social icon bar, inline `"Let's connect"` button, and paginated **Selected Works** on the left; paginated **Work History** and paginated **Latest Articles** on the right.
  - **Mobile (`< 960px`)**: Centered single-column editorial stack featuring a collapsible **View More** toggle for Work History and a dedicated bottom CTA cluster.
- **Standalone Showcase Directories (`showcase` Template — `/works` & `/blog`)**:
  - Dedicated directory layout featuring category filter pills, interactive `#tag` URL query filtering (`?tag=...`), optional merging of manual Home entries (`include_home_items`), and configurable 3-column uniform grid (`work`) or horizontal list (`article`) card modes.
- **Dedicated Portfolio Case Studies (`work_item` Template) & Media Lightbox**:
  - Two-column case study layout with structured project metadata (`Category`, `Tools / Stack`, `Duration`, `Client`, `Platform`, `Year`, `Live URL`, `Download URL`), multi-item image & video slider (supporting uploaded images, local `.mp4`/`.webm`/`.mov` files, YouTube, and Vimeo embeds), fullscreen Lightbox Pop-Up with touch swipe and keyboard controls, `#tag` pills, and category-matched **Related Works**.
- **Dual Blog Article Architecture (`item` Template)**:
  - Publish quick articles inline via frontmatter list items on the homepage, or create full child pages (`template: item`) under `/home` or `/blog` with dedicated permalink URLs, cover captions, `#tag` pills, Article Reader Modal support, and category-matched **Related Articles**.
- **Built-In SEO & Schema.org Structured Data**:
  - Dedicated SEO head partials (`work_seo_head.html.twig` and `article_seo_head.html.twig`) automatically generate canonical URLs, meta descriptions, dynamic keywords, Open Graph / Twitter Card tags, and JSON-LD Schema.org structured data (`WebSite`, `Person`, `CreativeWork`, `BlogPosting`, and `BreadcrumbList`) along with explicit Google Site Name (`og:site_name`) signals.
- **Self-Hosted Typography & Zero External Dependencies**:
  - Bundles `Inter` WOFF2 font weights (`400`–`800`) locally in `fonts/` alongside `fonts/OFL.txt` for fast loading, offline reliability, and GDPR compliance.
- **Global Single-Source Favicon & Footer**:
  - Upload your site favicon once under **Themes -> Pure Swiss Paper** (or place `favicon.png` / `favicon.ico` / `favicon.svg` in `user/images/`) and customize global footer lines across every page.

---

## Requirements

- **Grav CMS**: `2.0.0` or higher (**Grav 2.0+**)
- **PHP**: `7.4` or `8.x`
- **Plugins**: [Admin Panel](https://github.com/getgrav/grav-plugin-admin) (recommended for visual tab editing)

---

## Installation

### Method 1: Grav Admin Panel — Direct Install (Recommended)

1. Download `pure-swiss-paper_v1.1.1.zip`.
2. Log in to your **Grav Admin Panel** and navigate to **Tools -> Direct Install** in the left sidebar.
3. Upload or drop `pure-swiss-paper_v1.1.1.zip` into the package installer and click **Install**.
4. Navigate to **Themes**, locate **Pure Swiss Paper**, and click **Activate**.

### Method 2: Grav Package Manager (GPM CLI)

From the root directory of your Grav installation, run:

```bash
bin/gpm install pure-swiss-paper
```

### Method 3: Manual Installation (Git / FTP)

1. Extract the `pure-swiss-paper` folder into `user/themes/pure-swiss-paper` (or clone the repository directly):
   ```bash
   cd user/themes
   git clone https://github.com/ikrimabaskoro/grav-theme-pure-swiss-paper.git pure-swiss-paper
   ```
2. Set `pure-swiss-paper` as your active theme in `user/config/system.yaml`:
   ```yaml
   pages:
     theme: pure-swiss-paper
   ```
3. Clear the Grav cache:
   ```bash
   bin/grav clearcache
   ```

---

## Quickstart & Demo Content Setup (`01.home`, `02.works`, `03.blog`)

To populate your site with the complete sample portfolio, works directory, and editorial blog layout:

1. Copy the bundled folders from `user/themes/pure-swiss-paper/demo-pages/` into `user/pages/`:
   - `01.home/` — Main split-column portfolio & editorial landing page (`swiss_home` template)
   - `02.works/` — Selected Works showcase directory (`showcase` template) with 6 sample `work_item` case study child pages
   - `03.blog/` — Standalone editorial blog directory (`showcase` template) with 6 sample `item` article child pages
2. In **Grav Admin**, click **Cache -> Clear Cache** in the top-right toolbar (or run `bin/grav clearcache`).
3. Open **Pages** in Grav Admin to edit **Home**, **Works**, and **Blog** directly.

> **Using an Existing Home Page:** If you prefer to keep your existing `user/pages/01.home` folder, rename your markdown file to `swiss_home.md` (or set **Advanced -> Page Template** to `Swiss Home` in Grav Admin) and save the page.

---

## Configuration Guide

### 1. Global Theme Settings (`Themes -> Pure Swiss Paper`)

Navigate to **Grav Admin -> Themes -> Pure Swiss Paper** to configure site-wide branding:

| Field | Description |
| :--- | :--- |
| **Site Favicon** | Upload a `.ico`, `.png`, or `.svg` icon. Stored in `user/images/` and applied globally across the homepage and all subpages (`showcase`, `work_item`, `item`, `default`, `error`). You can also place `favicon.ico`, `favicon.png`, or `favicon.svg` directly inside `user/images/`. |
| **Copyright Line** | Global copyright notice displayed in the footer (supports inline HTML `<a>` links and `{year}` / `{site_title}` placeholders). Defaults to `© {year} {site_title}.` until customized or cleared. |
| **Powered By Line** | Optional secondary credit line displayed beneath the copyright notice (supports inline HTML `<a>` links and `{year}` / `{site_title}` placeholders). |

### 2. Homepage Content Tabs (`Pages -> Home`)

Open **Grav Admin -> Pages -> Home** to manage all homepage sections across four dedicated tabs:

#### Tab 1: Profile, Bio & Connect
- **Avatar Display Mode**: Choose between the built-in monochrome vector avatar or a custom photo uploaded in the **Content** tab (**Page Media**), automatically synced with the top subpage navigation bar.
- **Display Heading & Greeting Emoji**: Customize your hero headline and optional waving emoji.
- **Role / Subtitle & Short Bio**: Set your professional title and introductory bio paragraph.
- **Direct Contact Email & Connect Button**: Enter your **Direct Contact Email** to enable the interactive inquiry modal and mobile copy-email button, or set **Connect Button Action** to **Open External URL / Mailto** (e.g., Cal.com, Calendly, or `mailto:`). When no email or URL is configured, the inquiry form and copy-email controls stay hidden automatically.
- **Inquiry Modal Copy**: Customize the modal heading, intro description, and textarea placeholder directly in Admin to suit any profession.
- **Social Media Links**: Add, reorder, or remove links with built-in crisp SVG icons (`github`, `x`, `linkedin`, `instagram`, `email`, `globe`, `youtube`, `dribbble`).

#### Tab 2: Selected Works
- **Section Title, Projects Per Page & View More Link**: Configure the heading, pagination count (default: `2`), and optional bottom-right **View More** link pointing to `/works`.
- **Automatic `/works` Integration**: Published child pages under `02.works` merge automatically into Selected Works alongside manual entries.
- **Thumbnail Preview Mode**: Choose **Uploaded Page Image** (via Page Media) or six built-in UI preview artworks (`Swiss Editorial Mini UI`, `Obsidian Bento`, `Cloud Storefront`, `Grav Architecture`, `Mobility App`, `AI Studio`).

#### Tab 3: Work History
- **Roles Per Page / Initial Visible**: Controls desktop pagination (`1 / N`) and mobile initial visible cards before the **View More** button expands the remaining entries.
- **Work History Entries**: Configure `Company / Role Title`, `Date Range`, multi-line `Role Description`, and `Badge Icon Style` (six built-in SVG marks or a custom uploaded icon).

#### Tab 4: Latest Articles
- **Articles Per Page & View More Link**: Controls numbered pagination (`Prev`, `1`, `2`, `Next`) beneath the article list (default: `3`) and optional top-right **View More** link pointing to `/blog`.
- **Include Child Blog Pages (`use_child_pages`)**: Automatically surfaces published `item` pages from `/blog` or `/home` sorted newest first, supporting both the Article Reader Modal and full permalink pages.

### 3. Showcase Directories (`showcase` Template)

Create or edit `/works` (`02.works/showcase.md`) and `/blog` (`03.blog/showcase.md`) using the **Showcase** template:
- **Card Style (`display_mode`)**: Choose `Uniform Grid Card (3 per row)` (default for Works & Blog) or `Horizontal List Card`.
- **Show Category Filter (`show_filters`)**: Toggles automatic category filter pills above the grid.
- **Also Include Manual Items from Home Page (`include_home_items`)**: Merges inline entries from `Pages -> Home` with child pages in the directory.

### 4. Portfolio Case Studies (`work_item` Template)

Add child pages under `02.works` using the **Portfolio Work Item** template (`work_item.md`):
- **Portfolio Details**: Set `Short Description`, `Category` (or `Custom Category`), `Primary Thumbnail / Cover Image`, `Additional Media Slider & Videos` (images, `.mp4`/`.webm`, YouTube, Vimeo), `Tools / Stack`, `Duration`, `Client`, `Platform`, `Year`, `Live Project URL`, `Download / Repository URL`, `Tags`, and `SEO Meta Description`.

### 5. Blog Article Subpages (`item` Template)

Add child pages under `03.blog` (or `01.home`) using the **Item** template (`item.md`):
- **Article Details & SEO**: Set `Category`, `Custom Category Override`, `Read Time`, `Subtitle / Lead Paragraph`, `Short Card Summary`, `Cover Image`, `Cover Image Caption & SEO Alt Text`, `Tags & SEO Keywords`, `SEO Meta Description`, and `Author Name`.

---

## Directory Structure

```text
pure-swiss-paper/
├── blueprints/
│   └── pages/
│       ├── item.yaml             # Admin fields & SEO metadata for blog article pages
│       ├── showcase.yaml         # Admin settings for /works & /blog directory pages
│       ├── swiss_home.yaml       # Admin tabs for Homepage (Profile, Works, History, Articles)
│       └── work_item.yaml        # Admin fields, media slider & specs for case study pages
├── css/
│   └── pure-swiss-paper.css      # Locked light-mode Swiss grid, showcase, detail, lightbox & responsive styles
├── demo-pages/
│   ├── 01.home/
│   │   └── swiss_home.md         # Ready-to-use sample homepage content
│   ├── 02.works/
│   │   ├── showcase.md           # Sample /works directory configuration
│   │   └── */work_item.md        # 6 sample portfolio case study child pages with cover images
│   └── 03.blog/
│       ├── showcase.md           # Sample /blog directory configuration
│       └── */item.md             # 6 sample blog article child pages with cover images
├── fonts/
│   ├── OFL.txt                   # SIL Open Font License 1.1 text for Inter
│   └── swiss-paper-sans-*.woff2  # Self-hosted Inter font weights (400–800)
├── images/
│   ├── avatar-default.png        # Built-in monochrome portrait avatar
│   ├── favicon.png               # Fallback theme favicon (PNG)
│   └── favicon.svg               # Fallback theme favicon (SVG)
├── js/
│   └── pure-swiss-paper.js       # Vanilla JS pagination, modals, media slider, lightbox & toast logic
├── templates/
│   ├── partials/
│   │   ├── article_seo_head.html.twig  # Open Graph, Twitter Card & BlogPosting JSON-LD for articles
│   │   ├── base.html.twig              # Base HTML shell, light-locked meta & global favicon
│   │   ├── footer.html.twig            # Global footer partial
│   │   ├── icons.html.twig             # SVG icon & mini-thumbnail macros
│   │   ├── nav.html.twig               # Top navigation partial with synced site avatar & active states
│   │   ├── work_detail.html.twig       # Shared case study detail, media slider & Lightbox markup
│   │   └── work_seo_head.html.twig     # Open Graph, Twitter Card & CreativeWork JSON-LD for works
│   ├── default.html.twig         # Standard content page template
│   ├── error.html.twig           # 404 / HTTP error page template
│   ├── item.html.twig            # Dedicated blog article subpage template
│   ├── showcase.html.twig        # Multi-item /works & /blog directory template with filters
│   ├── swiss_home.html.twig      # Main split-column portfolio & blog template
│   └── work_item.html.twig       # Dedicated portfolio case study template
├── blueprints.yaml               # Theme metadata & global Admin settings (Favicon & Footer)
├── CHANGELOG.md                  # Release history (v1.0.0 – v1.1.1)
├── LICENSE                       # MIT License & font license notices
├── pure-swiss-paper.php          # Theme class registering blueprints, templates & global variables
├── pure-swiss-paper.yaml         # Default theme configuration
├── README.md                     # Documentation
├── screenshot.jpg                # 1200x900 Admin preview screenshot
└── thumbnail.jpg                 # 400x300 Admin thumbnail
```

---

## Credits & License

- **Author**: [Ikrima Baskoro](https://ikrimabaskoro.my.id)
- **Default Portrait Avatar (`images/avatar-default.png`)**: Original monochrome line-art avatar created by Ikrima Baskoro and included with the theme under the [MIT License](LICENSE).
- **Demo Abstract Illustration Thumbnails (`demo-pages/02.works/` & `demo-pages/03.blog/`)**: Original abstract illustration thumbnails created by Ikrima Baskoro for the demo portfolio works and blog articles, included and released under the [MIT License](LICENSE).
- **Typography (`fonts/swiss-paper-sans-*.woff2`)**: Self-hosted **Inter** typeface licensed under the [SIL Open Font License (OFL 1.1)](fonts/OFL.txt) — full license text included in `fonts/OFL.txt`.
- **Theme License**: Released under the [MIT License](LICENSE).
