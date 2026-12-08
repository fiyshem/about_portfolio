# Mohammad Umar Faiz — Developer Portfolio

A responsive Node.js + Express + EJS portfolio for Mohammad Umar Faiz. The interface follows the supplied Figma portfolio-template reference: a graphite cover panel, bright white content cards, oversized geometric sans-serif typography, clean project grids, and restrained coral, green, pink and yellow accents. The layout is tuned for narrow phones (320–390px), standard/large phones, tablet portrait and landscape, compact laptops and desktop screens.

The Bird Atlas, Hatchery and Environmental Controller screenshots are **project-specific evidence images**. They are used in their matching project cards and case-study pages; they do not define the portfolio's overall theme.

## Included work

### Professional systems
- Poultry Grading & Egg Analytics
- Bag Weight Monitoring
- Hatchery Environment Monitoring
- Environmental Controller Monitoring

### Independent educational websites
- Mountains of the World Atlas
- The World of Birds
- The World of Trees
- Fruit Atlas
- Vegetable Atlas

## Responsive behaviour

The layout has dedicated breakpoints for compact phones (up to 390px), mobile (up to 620px), tablet portrait/large phones (621–860px), tablets and small laptops (up to 980px), and compact laptop widths (up to 1120px). Navigation collapses into an accessible menu before the header becomes crowded. Project cards, skills grids, case-study layouts, mobile-app screenshot galleries, contact details and footer links reflow to avoid horizontal scrolling. Touch targets and text remain readable on smaller screens, while screenshots retain their full content.

Suggested manual checks after starting the site: 320×640, 375×812, 430×932, 768×1024, 820×1180, 1024×768, 1280×800 and 1440×900.

## Requirements

- Windows 10/11, macOS or Linux
- Node.js 20 or newer (npm is included with Node.js)
- Internet access for the first `npm install` and for technology logos loaded from Devicon CDN

## Run on Windows

1. Extract the ZIP directly to `D:\` so the project folder is `D:\about_portfolio`.
2. Open PowerShell and run:

```powershell
Set-Location -LiteralPath "D:\about_portfolio"
node --version
npm --version
npm install
npm run check
npm start
```

3. Open `http://localhost:3000` in Chrome or Edge.
4. Stop the server with `Ctrl+C` in PowerShell.

You can also double-click `START-PORTFOLIO.bat`. It installs dependencies when needed, runs the project checks and starts the website. Use `CHECK-PORTFOLIO.bat` to run checks without starting the server.

### If port 3000 is already in use

```powershell
$env:PORT = "3001"
npm start
```

Then open `http://localhost:3001`.

## Project structure

```text
about_portfolio/
├── data/projects.js          # Project copy, links, stack and screenshots
├── public/
│   ├── css/style.css         # Responsive Figma-inspired design system
│   ├── js/main.js            # Navigation, filters and icon fallbacks
│   └── images/               # Presentation screenshots only
├── scripts/check.js          # Project and asset validation
├── views/
│   ├── partials/             # Shared header and footer
│   ├── index.ejs              # Portfolio cover and overview
│   ├── project.ejs            # Individual project case studies
│   └── 404.ejs
├── index.js                   # Vercel entry point
├── server.js                  # Local Express server
└── package.json
```

## Image placement

The supplied Bird Atlas homepage screenshot is used only for **The World of Birds** project. The hatchery layout screenshot is used for **Hatchery Environment Monitoring**. The dark controller dashboard screenshot is used for **Environmental Controller Monitoring**. These screenshots are also used as their matching thumbnails in the work listing.

Review the controller screenshot before public deployment. It contains example device/farm identifiers and operational readings; replace it with a redacted capture if those details should not be public.

## Editing content

- Change project names, summaries, technologies, images and links in `data/projects.js`.
- Replace a screenshot under `public/images/` while keeping the filename, or change the matching `image` path in `data/projects.js`.
- Update the email, GitHub and LinkedIn references in `server.js`, `views/partials/header.ejs`, `views/partials/footer.ejs` and `views/index.ejs` if they change.
- Do not include company source code, production database exports, passwords, private telemetry or internal configuration in a public portfolio repository.

## Deploy to GitHub and Vercel

Create an empty GitHub repository named `umar-faiz-portfolio` under `https://github.com/fiyshem`. Then run these commands in PowerShell from `D:\about_portfolio`:

```powershell
git init
git add .
git commit -m "Build personal developer portfolio"
git branch -M main
git remote add origin https://github.com/fiyshem/umar-faiz-portfolio.git
git push -u origin main
```

If you have already configured a remote, inspect it with `git remote -v` before changing it.

In Vercel, import `fiyshem/umar-faiz-portfolio`. Keep automatic Express detection and default build/output settings; do not configure a static output directory. Deploy, then use the generated Vercel URL in your LinkedIn Featured section.

## Notes

- The four ABIS case studies describe professional work but do not include private company source code or backend configuration.
- The five educational sites link to their public GitHub repositories and live deployments.
- Technology logos use the Devicon CDN; the text labels remain visible if an individual logo cannot load.
- This is a static portfolio and does not store visitor information or use a contact form.
- The page layout and colour system are recreated from the supplied Figma screenshot as web components. The native Figma source components were not exported from Figma.


## Latest visual update

- Enlarged typography across navigation, cover, project cards, technology, detail pages and contact sections.
- Rebalanced the desktop cover so the graphite introduction panel, actions, technology icons and bottom meta fit together cleanly; added a tighter layout for shorter desktop windows without changing the phone/tablet stacking rules.
- Increased brand-logo, discipline, service and technology icon sizes.
- Added self-contained SVG icons for Modbus RTU, RS-485, Bluetooth SPP and HC-05.
- Replaced the intentionally blurred bag-weight and poultry-grading previews with the original clear dashboard screenshots supplied in the project bundle.
- Removed image overlay labels/arrows and use `object-fit: contain` so visitors can inspect the full dashboard screenshots.


### Project screenshot galleries (1.3.2)

Project gallery images keep their intrinsic aspect ratio. Landscape website captures span the available content width, while portrait mobile-app captures stay centred at a readable maximum width.
