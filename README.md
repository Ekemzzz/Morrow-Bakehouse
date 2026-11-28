# Morrow Bakehouse

A responsive bakery portfolio homepage built with React, Vite, Tailwind CSS, Framer Motion, React Router DOM, and Lucide React. This phase implements the homepage only; separate About, Menu, Gallery, and Contact pages plus production checkout and newsletter delivery remain for later phases.

## Development

```sh
pnpm install
cp .env.example .env
pnpm dev
```

Fill `.env` with the Supabase project URL and browser-safe publishable/anonymous key. Never expose a Supabase service-role key through a `VITE_` variable. The development server uses port `3000`.

## Homepage

The home route contains a promotional announcement bar, responsive navigation, animated editorial hero, six featured categories, bestseller cards, bakery story, custom-orders callout, testimonials, newsletter sign-up, and contact/opening-hours footer. The bakery name, testimonials, menu text, sample Naira prices, and contact details are sample content intended for replacement with the owner's details.

Original bakery photographs are referenced through project-managed `/manus-storage/` image URLs. The hero and story photos use large editorial compositions; the three bestseller cards use individual product images.

Add-to-cart buttons update an in-memory cart preview in the header. The preview supports quantity counts, removal, and a subtotal, but does not submit checkout orders. The newsletter form validates an email and shows an on-page acknowledgement; it does not store or send subscriptions yet.

## Design system

Shared design tokens live in `src/index.css` and are exposed through Tailwind's static theme. The palette uses primary background `#F7F0E5`, secondary background `#EFE3D3`, text `#29231F`, accent `#70452E`, secondary accent `#C69C72`, and white `#FFFFFF`. Playfair Display is used for editorial headings and DM Sans for body copy.

The system includes fluid type and spacing scales, semantic colors, border and radius tokens, card/photo shadows, easing and duration tokens, plus reduced-motion support. Reusable primitives include `.site-container`, `.section-space`, `.design-card`, and `.bakery-photo`.

## Main dependencies

- **React / React DOM** — component UI and browser rendering.
- **Vite** — development server and production bundler.
- **Tailwind CSS** with its Vite plugin — utility styling and design tokens.
- **React Router DOM** — single-page route composition.
- **Framer Motion** — motion and accessible entrance transitions.
- **Lucide React** — tree-shakeable icons.
- **Supabase JS** — browser client foundation; inactive until both Supabase environment values are provided.

## Source structure

```text
src/
  App.jsx                 Router and cart-provider shell
  main.jsx                React entry point
  index.css               Tailwind theme and global visual tokens/primitives
  components/             Announcement, navigation, cards, motion, and footer
  context/                In-memory cart state shared by header and products
  data/homepage.js        Sample category, product, and testimonial content
  pages/HomePage.jsx      Homepage section composition and newsletter form
  services/               Supabase client and later external integrations
  hooks/                  Reusable React hooks
  utils/                  Framework-independent helpers
public/
  manus-routes.json       Managed-preview page route manifest
  project-mark.svg        Project metadata mark
```

`vite.config.js` connects React and Tailwind to Vite. `pnpm-workspace.yaml` pins the lifecycle-script policy; `package.json` pins pnpm and defines standard scripts. `.env.example` documents Supabase values, and `.gitignore` prevents local credentials from being committed. `app.config.ts` supplies the Webdev project mark URL.
