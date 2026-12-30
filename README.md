# Lumen Architects

A bilingual, responsive portfolio landing page for a fictional architecture and interior design studio based in Málaga, Spain. The project explores an editorial visual language inspired by Mediterranean architecture: natural light, warm materials, generous spacing and understated motion.

[Live demo — English](https://lumen-architects-tz76.netlify.app/en) · [Spanish version](https://lumen-architects-tz76.netlify.app/es)

## Project overview

Lumen Architects is a personal frontend portfolio project. It brings together responsive design, internationalization, accessible interactions and automated end-to-end testing in a single-page experience.

The site includes a photographic hero, an introduction to the studio, services, selected projects, testimonials and contact information. Visitors can navigate directly to each section, choose English or Spanish, and select a light, dark or system-based appearance.

## Design and features

- **Responsive layout:** an editorial composition adapted to mobile, tablet and desktop screens.

- **Bilingual experience:** English and Spanish content and localized accessibility labels with `next-intl`.

- **Theme switching:** light, dark and system preferences with `next-themes`.

- **Image carousel:** Embla Carousel with previous/next controls, slide status and parallax.

- **Subtle motion:** reusable reveal animations, animated icons and interaction feedback using Motion.

- **Project details:** native HTML dialogs containing project descriptions and technical specifications.

- **Accessible navigation:** section anchors, a full-screen mobile menu and a skip-to-content link.

- **SEO and metadata:** localized metadata, crawler directives and a multilingual XML sitemap.

### Responsive previews

#### Light mode

##### Desktop

\<p align="center">
&#x20; \<img src="docs/images/desktop-light.jpg" alt="Lumen Architects desktop homepage in light mode" width="800" />
\</p>

##### Mobile

\<p align="center">
&#x20; \<img src="docs/images/mobile-light.jpg" alt="Lumen Architects mobile homepage in light mode" width="280" />
&#x20; \<img src="docs/images/mobile-light-menu.jpg" alt="Mobile navigation with language and appearance controls in light mode" width="280" />
\</p>

#### Dark mode

The light and dark palettes share semantic design tokens to keep the visual identity consistent across the interface.

##### Desktop

\<p align="center">
&#x20; \<img src="docs/images/desktop-dark.jpg" alt="Lumen Architects desktop homepage in dark mode" width="800" />
\</p>

##### Mobile

\<p align="center">
&#x20; \<img src="docs/images/mobile-dark.jpg" alt="Lumen Architects mobile homepage in dark mode" width="280" />
&#x20; \<img src="docs/images/mobile-dark-menu.jpg" alt="Mobile navigation with language and appearance controls in dark mode" width="280" />
\</p>

## Tech stack

| Area                                 | Technologies                                             |
| ------------------------------------ | -------------------------------------------------------- |
| Framework                            | Next.js 16 (App Router), React, TypeScript               |
| Styling                              | Tailwind CSS v4, CSS custom properties, fluid typography |
| UI primitives and icons              | Base UI, Lucide React                                    |
| Internationalization                 | next-intl                                                |
| Theme management                     | next-themes                                              |
| Carousel                             | Embla Carousel                                           |
| Animations                           | Motion                                                   |
| SEO                                  | Next.js Metadata API, robots.txt, XML sitemap            |
| Code quality                         | Biome, TypeScript                                        |
| End-to-end and accessibility testing | Playwright, axe-core                                     |
| Deployment                           | Netlify                                                  |
| Version control and planning         | Git, GitHub, Trello                                      |

## Accessibility

Accessibility is part of the design and implementation process, with WCAG 2.2 Level AA as the target. Key considerations include:

- Semantic HTML landmarks and a consistent heading hierarchy.

- Localized accessible names and the appropriate document language.

- Visible keyboard focus, a skip link and labeled interactive controls.

- Native modal dialogs with keyboard interaction and focus management.

- Alternative text for informative imagery and empty alternatives for decorative imagery.

- Semantic color tokens and contrast checks in light and dark mode.

- Support for `prefers-reduced-motion` in visual effects.

- Responsive reflow checks at narrow viewport widths.

Automated accessibility checks help identify detectable issues, but they do not replace manual keyboard, screen reader, contrast or reflow testing. This project does not claim formal WCAG conformance or certification.

## Performance and quality

The project uses `next/image`, responsive image sizing, lazy loading for non-critical imagery, and an emphasis on lightweight interactions. Lighthouse is used to review performance, accessibility, best practices and SEO on a production build.

\<p align="center">
&#x20; \<img src="docs/images/accesibility.png" alt="Lighthouse audit results for performance, accessibility, best practices and SEO" width="800" />
\</p>

Lighthouse results depend on the device, browser, network and audit configuration.

### Search engine optimization

Localized metadata, `robots.txt` and an XML sitemap support search engine discovery. The sitemap includes the English and Spanish homepages and their language alternatives.

- [robots.txt](https://lumen-architects-tz76.netlify.app/robots.txt)

- [sitemap.xml](https://lumen-architects-tz76.netlify.app/sitemap.xml)

## Getting started

### Requirements

- Git

- Node.js (a supported LTS release; Node.js 24 is a recommended starting point for this stack)

- pnpm 11.0.8, as specified in `package.json`

### Installation

```bash
git clone https://github.com/nuriadevs/lumen-architects.git
cd lumen-architects
pnpm install --frozen-lockfile
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/es](http://localhost:3000/es).

### Production build

```bash
pnpm build
pnpm start
```

### Code quality

```bash
pnpm exec biome check .
pnpm exec tsc --noEmit
```

Run `pnpm format` to format the project when needed.

## Automated testing

The Playwright suite is organized around key user journeys and automated accessibility checks:

| Test file               | Coverage                                                                   |
| ----------------------- | -------------------------------------------------------------------------- |
| `navigation.spec.ts`    | Localized homepages, document language and language switching              |
| `theme.spec.ts`         | Light and dark themes, stored preference and system color scheme           |
| `mobile-menu.spec.ts`   | Opening, closing, keyboard interaction, navigation and responsive behavior |
| `carousel.spec.ts`      | Slide count, navigation controls and reduced-motion parallax behavior      |
| `projects.spec.ts`      | Project information dialogs and keyboard dismissal                         |
| `responsive.spec.ts`    | Horizontal overflow across mobile, tablet and desktop widths in ES/EN      |
| `accessibility.spec.ts` | Automated axe checks for localized pages, themes and open dialogs          |

Install the browser used by the test configuration:

```bash
pnpm exec playwright install chromium
```

On Linux, if Playwright reports missing system dependencies, follow its installation guidance (for example, `pnpm exec playwright install --with-deps chromium`).

Run the complete suite:

```bash
pnpm test:e2e
```

Run one test file, use the interactive runner, or open the HTML report:

```bash
pnpm exec playwright test tests/e2e/navigation.spec.ts
pnpm test:e2e:ui
pnpm test:e2e:report
```

The configured test web server builds and serves the application on port 3100, so a separate development server is not required. Stop any running server that uses the same project's build directory before starting the suite.

\<p align="center">
&#x20; \<img src="docs/images/test.png" alt="Playwright report showing end-to-end and automated accessibility test results" width="800" />
\</p>

## Project structure

```text
lumen-architects/
├── docs/
│   └── images/          # Portfolio screenshots and audit results
├── messages/            # English and Spanish translations
├── public/              # Photography and visual assets
├── src/
│   ├── app/
│   │   ├── [locale]/    # Localized App Router layout and page
│   │   ├── robots.ts    # Search engine crawling rules
│   │   └── sitemap.ts   # Localized XML sitemap
│   ├── components/
│   │   ├── animations/  # Reusable motion components
│   │   ├── layout/      # Header, footer, mobile menu and language switcher
│   │   ├── projects/    # Project information dialog
│   │   ├── providers/   # Theme provider
│   │   ├── sections/    # Landing page sections
│   │   └── ui/          # Shared UI primitives and theme switcher
│   ├── hooks/           # Carousel and mobile dialog behavior
│   ├── i18n/            # Locale routing and navigation
│   ├── lib/             # Content data, constants and utilities
│   ├── styles/          # Global styles and design tokens
│   └── types/           # Shared TypeScript types
├── tests/
│   └── e2e/             # Playwright test suite
├── biome.json
├── playwright.config.ts
└── package.json
```

## Project scope and content

This website is a fictional studio concept created for learning and portfolio purposes. The studio, projects, testimonials and business contact details are illustrative. There are no contact forms, databases or custom data-collection services as part of the application. Browser preferences may be stored by the theme and localization libraries.

## Image credits

Architectural and interior photography is sourced from [Unsplash](https://unsplash.com/) for illustrative purposes. The photographs are not original architectural work by the fictional studio. See the [Unsplash License](https://unsplash.com/license) for the applicable image terms.

## Author

Designed and developed by **Nuria Vázquez** as a frontend portfolio project.

[Portfolio](https://nuriavazquez.dev) · [GitHub](https://github.com/nuriadevs)
