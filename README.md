# Freelance Portfolio - Cyrus Wilson

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Setup](#setup)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

## Introduction

This is a freelance portfolio website of Cyrus Wilson, showcasing his skills when it comes to technology. Showcasing his passion about video editing and website development.

## Features

- Dark, minimal design with a drifting glow and grid in the hero
- Rotating role title with a pause button
- Scrolling strip of tools, filterable project grid with a cursor spotlight on each card
- Sections fade in as you scroll; the nav highlights the current section and hides while scrolling down
- Contact form with inline validation, sent through EmailJS
- Responsive from phones to wide screens, keyboard accessible, and respects reduced-motion settings

## Technologies Used

- React 19 + Vite
- Tailwind CSS v4 (design tokens live in `@theme` in `src/index.css`)
- EmailJS (`@emailjs/browser`) for the contact form, with keys served by a Vercel function (`api/env.js`)
- React Icons (Font Awesome 6 set)
- Google Fonts (Space Grotesk for headings, Inter for text)

## Project Structure

- `src/data/content.js` — all text, projects, services, tools and links. Edit this to update the portfolio.
- `src/components/` — one component per section (Nav, Hero, Marquee, Projects, About, Services, Contact, Footer)
- `src/components/ui.js` — shared Tailwind class lists (buttons, cards, headings)
- `src/index.css` — Tailwind import, colour/font tokens, animations and the scroll-reveal effect
- `public/` — images and files served as-is
- `api/env.js` — Vercel function that returns the EmailJS keys

## Setup

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/HaruCy16/FREELANCE-PORTFOLIO.git
   cd FREELANCE-PORTFOLIO
   npm install
   ```
2. Start the dev server: `npm run dev`
3. Build for production: `npm run build` (output goes to `dist/`), then `npm run preview` to check it with the production security headers

The contact form needs your EmailJS keys. Either:

- **Locally (and on Vercel):** copy `.env.example` to `.env.local` and fill in `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID` and `VITE_EMAILJS_TEMPLATE_ID`. On Vercel, add the same `VITE_*` variables, then redeploy.
- **Vercel only:** set `EMAILJS_PUBLIC_KEY`, `EMAILJS_SERVICE_ID` and `EMAILJS_TEMPLATE_ID`; the form fetches them from `/api/env`.

The EmailJS template should use `{{name}}`, `{{email}}` and `{{message}}`.

## Usage

- Click the navigation links to scroll to each section; on mobile, use the menu button at the top right.
- The title under the name rotates every few seconds. Use the pause button to stop it.
- All animation turns off when the device asks for reduced motion.
- To add a project, add an entry to `projects` in `src/data/content.js` and put its screenshot in `public/projects_images/`. Use `crop` to choose which part of a tall screenshot shows in the card.

## Security

- **Security headers** (set in `vercel.json`): a strict Content-Security-Policy, clickjacking protection, HSTS, `nosniff`, a referrer policy and a permissions policy. `npm run build && npm run preview` serves the same headers locally, so test there after adding any new outside script, font or API.
- **Contact form spam protection**: a hidden honeypot field, a minimum fill time, length limits, EmailJS headless-browser blocking, and one message per 30 seconds per browser.
- **`/api/env`** only answers GET requests and is never cached. The EmailJS public key is meant to be public, so also restrict it to your domain in the EmailJS dashboard (Account → Security → Domain allowlist).

## Contributing

Contributions are welcome! Please fork the repository and create a pull request with your changes. This will help the developer to further improve his skills especially in web development!!

## License

This project is licensed under the MIT License. See the LICENSE file for more details.
