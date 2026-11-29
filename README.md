# Pure Swiss Paper Theme for Grav CMS

A responsive, minimalist-clean, ultra-crisp personal portfolio and blogging theme built for **Creative Vibe Coders**, designers, and independent developers on **Grav CMS 1.7 / 2.0**.

![Pure Swiss Paper Preview](screenshot.jpg)

## Overview

**Pure Swiss Paper** embraces Swiss editorial grid discipline: a pure `#FFFFFF` paper canvas, `1px solid #E5E7EB` hairline borders, high-contrast `#111827` typography, self-hosted `Inter` WOFF2 fonts, and zero external CSS/JS framework bloat. Every section on the homepage—from your profile and social links to **Selected Works**, **Work History**, and **Latest Articles**—is managed visually through structured tabs in the **Grav Admin Panel**.

---

## Features

- **Locked Light-Mode Swiss Paper Aesthetic**: Enforces `<meta name="color-scheme" content="only light">` and `#FFFFFF` surfaces so mobile browsers and OS-level dark modes never invert your carefully calibrated palette.
- **Responsive Desktop Split & Mobile Editorial Layouts**:
  - **Desktop (`>= 960px`)**: Balanced two-column split layout with your profile hero, social icon bar, inline `"Let's connect"` button, and paginated **Selected Works** on the left; paginated **Work History** and paginated **Latest Articles** on the right.
  - **Mobile (`< 960px`)**: Centered single-column editorial stack featuring a collapsible **View More** toggle for Work History and a dedicated bottom CTA cluster.
- **Zero-Database Modular Admin Tabs (`Pages -> Home`)**:
  - Edit your Avatar (built-in monochrome vector or Page Media photo), Display Heading, Role Subtitle, Bio, Social Media Links, Connect CTA, Inquiry Modal copy, **Selected Works**, **Work History**, and **Latest Articles** directly in Grav Admin without touching Twig or CSS files.
- **Dual Blog Article Architecture**:
  - Publish quick articles inline via frontmatter list items on the homepage, or create full child pages (`template: item`) that automatically merge into **Latest Articles** (even without numeric folder prefixes) with both modal reading and dedicated permalink pages.
- **Interactive Modals & Micro-Interactions**:
  - Built-in vanilla JavaScript (`pure-swiss-paper.js`) powers client-side pagination, case study detail modals, rich Markdown article reader modals, a configurable `"Let's connect"` inquiry brief modal, and one-click email copying with toast confirmation.
- **Self-Hosted Typography & Zero External Dependencies**:
  - Bundles `Inter` WOFF2 font weights (`400`–`800`) locally in `fonts/` alongside `fonts/OFL.txt` for fast loading, offline reliability, and GDPR compliance.
- **Global Single-Source Favicon & Footer**:
  - Upload your site favicon once under **Themes -> Pure Swiss Paper** (or place `favicon.png` / `favicon.ico` / `favicon.svg` in `user/images/`) and customize global footer lines across every page.

---

## Requirements

- **Grav CMS**: `1.7.8` or higher (compatible with **Grav 1.7** and **Grav 2.0**)
- **PHP**: `7.4` or `8.x`
- **Plugins**: [Admin Panel](https://github.com/getgrav/grav-plugin-admin) (recommended for visual tab editing)

---

## Installation

### Method 1: Grav Admin Panel — Direct Install (Recommended)

1. Download `grav-theme-pure-swiss-paper.zip`.
2. Log in to your **Grav Admin Panel** and navigate to **Tools -> Direct Install** in the left sidebar.
3. Upload or drop `grav-theme-pure-swiss-paper.zip` into the package installer and click **Install**.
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

## Quickstart & Demo Content Setup

To populate your site with the sample portfolio layout and immediately unlock all four custom Admin tabs:

1. Copy the bundled sample homepage folder `user/themes/pure-swiss-paper/demo-pages/01.home` into `user/pages/01.home` (replace or back up any existing `01.home` folder).
2. In **Grav Admin**, click **Cache -> Clear Cache** in the top-right toolbar (or run `bin/grav clearcache`).
3. Open **Pages -> Home** in Grav Admin to edit your profile, projects, work history, and articles.

> **Using an Existing Home Page:** If you prefer to keep your existing `user/pages/01.home` folder, rename your markdown file to `swiss_home.md` (or set **Advanced -> Page Template** to `Swiss Home` in Grav Admin) and save the page.

---

## Configuration Guide

### 1. Global Theme Settings (`Themes -> Pure Swiss Paper`)

Navigate to **Grav Admin -> Themes -> Pure Swiss Paper** to configure site-wide branding:

| Field | Description |
| :--- | :--- |
| **Site Favicon** | Upload a `.ico`, `.png`, or `.svg` icon. Stored in `user/images/` and applied globally across the homepage and all subpages (`default`, `item`, `error`). You can also place `favicon.ico`, `favicon.png`, or `favicon.svg` directly inside `user/images/`. |
| **Copyright Line** | Global copyright notice displayed in the footer (supports inline HTML `<a>` links and `{year}` / `{site_title}` placeholders). Defaults to `© {year} {site_title}.` until customized or cleared. |
| **Powered By Line** | Optional secondary credit line displayed beneath the copyright notice (supports inline HTML `<a>` links and `{year}` / `{site_title}` placeholders). |

### 2. Homepage Content Tabs (`Pages -> Home`)

Open **Grav Admin -> Pages -> Home** to manage all portfolio sections across four dedicated tabs:

#### Tab 1: Profile, Bio & Connect
- **Avatar Display Mode**: Choose between the built-in monochrome vector avatar or a custom photo uploaded in the **Content** tab (**Page Media**).
- **Display Heading & Greeting Emoji**: Customize your hero headline and optional waving emoji.
- **Role / Subtitle & Short Bio**: Set your professional title and introductory bio paragraph.
- **Direct Contact Email & Connect Button**: Enter your **Direct Contact Email** to enable the interactive inquiry modal and mobile copy-email button, or set **Connect Button Action** to **Open External URL / Mailto** (e.g., Cal.com, Calendly, or `mailto:`). When no email or URL is configured, the inquiry form and copy-email controls stay hidden automatically.
- **Inquiry Modal Copy**: Customize the modal heading, intro description, and textarea placeholder directly in Admin to suit any profession.
- **Social Media Links**: Add, reorder, or remove links with built-in crisp SVG icons (`github`, `x`, `linkedin`, `instagram`, `email`, `globe`, `youtube`, `dribbble`).

#### Tab 2: Selected Works
- **Section Title & Projects Per Page**: Set the heading and how many project cards appear per page (default: `2`, with automatic `1 / N` pagination controls).
- **Thumbnail Preview Mode**: Defaults to the clean neutral **Swiss Editorial Mini UI**, or choose **Uploaded Page Image** (via Page Media) or five additional built-in UI preview artworks (`Obsidian Bento`, `Cloud Storefront`, `Grav Architecture`, `Mobility App`, `AI Studio`).
- **Case Study Modal Details**: Add `Year`, `Category`, `Case Study Summary`, comma-separated `Tech / Design Stack` tags, and an optional `Live Project URL`.

#### Tab 3: Work History
- **Roles Per Page / Initial Visible**: Controls desktop pagination (`1 / N`) and mobile initial visible cards before the **View More** button expands the remaining entries.
- **Work History Entries**: Configure `Company / Role Title`, `Date Range`, multi-line `Role Description`, and `Badge Icon Style` (six built-in SVG marks or a custom uploaded icon).

#### Tab 4: Latest Articles
- **Articles Per Page**: Controls numbered pagination (`Prev`, `1`, `2`, `Next`) beneath the article list (default: `3`).
- **Include Child Blog Pages (`use_child_pages`)**: When enabled, published child pages created under `01.home` using the `item` template (`page.children.published.ofType('item')`) automatically merge with inline frontmatter articles, sorted newest first—even without numeric folder prefixes.
- **Article Reader Modal**: Clicking any article card opens a clean typography reader modal with full Markdown formatting support.

### 3. Creating Dedicated Blog Subpages (`item` Template)

To publish long-form articles with standalone URLs (e.g., `/my-article-slug`):

1. In **Grav Admin -> Pages**, click **Add -> Add Page**.
2. Set **Parent Page** to `Home` and **Page Template** to `Item`.
3. Fill in the **Article Card Details** tab (`Category`, `Read Time`, `Short Card Summary`, and `Card Cover Thumbnail`), write your post in the **Content** tab, and click **Save**.

---

## Directory Structure

```text
pure-swiss-paper/
├── blueprints/
│   └── pages/
│       ├── item.yaml             # Admin fields for child blog subpages
│       └── swiss_home.yaml       # Admin tabs for Homepage (Profile, Works, History, Articles)
├── css/
│   └── pure-swiss-paper.css      # Locked light-mode Swiss grid, cards, modals & responsive styles
├── demo-pages/
│   └── 01.home/
│       └── swiss_home.md         # Ready-to-use sample portfolio content
├── fonts/
│   ├── OFL.txt                   # SIL Open Font License 1.1 text for Inter
│   └── swiss-paper-sans-*.woff2  # Self-hosted Inter font weights (400–800)
├── images/
│   ├── avatar-default.png        # Built-in monochrome raster avatar (Freepik / Magnific)
│   ├── favicon.png               # Fallback theme favicon (PNG)
│   └── favicon.svg               # Fallback theme favicon (SVG)
├── js/
│   └── pure-swiss-paper.js       # Vanilla JS pagination, modals, email copy & toast logic
├── templates/
│   ├── partials/
│   │   ├── base.html.twig        # Base HTML shell, light-locked meta & global favicon
│   │   ├── footer.html.twig      # Global footer partial
│   │   ├── icons.html.twig       # SVG icon & mini-thumbnail macros
│   │   └── nav.html.twig         # Clean top navigation partial for subpages
│   ├── default.html.twig         # Standard content page template
│   ├── error.html.twig           # 404 / HTTP error page template
│   ├── item.html.twig            # Dedicated blog article subpage template
│   └── swiss_home.html.twig      # Main split-column portfolio & blog template
├── blueprints.yaml               # Theme metadata & global Admin settings (Favicon & Footer)
├── CHANGELOG.md                  # Release history
├── LICENSE                       # MIT License & third-party asset/font notices
├── pure-swiss-paper.php          # Theme class registering blueprints & templates
├── pure-swiss-paper.yaml         # Default theme configuration
├── README.md                     # Documentation
├── screenshot.jpg                # 1200x900 Admin preview screenshot
└── thumbnail.jpg                 # 400x300 Admin thumbnail
```

---

## Credits & License

- **Author**: [Ikrima Baskoro](https://ikrimabaskoro.my.id)
- **Default Vector Avatar (`images/avatar-default.png`)**: Monochrome illustration designed by [Freepik](https://www.freepik.com) (Magnific). Redistributed in flattened raster PNG format (without original AI, PSD, or SVG source files) under the Freepik Free License with attribution to Freepik.
- **Typography (`fonts/swiss-paper-sans-*.woff2`)**: Self-hosted **Inter** typeface licensed under the [SIL Open Font License (OFL 1.1)](fonts/OFL.txt) — full license text included in `fonts/OFL.txt`.
- **Theme License**: Released under the [MIT License](LICENSE).
