# Pathik Shah’s Portfolio

**[View the live portfolio on Vercel](https://revamp-portfolio-website.vercel.app/)**

A collection of my web projects, technical skills, education, work experience, and client testimonials.

## Design and technology

The design draws on Edocode’s green palette, with floating navigation, an animated portrait, and light and dark themes that remember your preference. The site serves Bricolage Grotesque, Inter, and JetBrains Mono locally.

Next.js 16 App Router and React 19 generate the static site. Custom CSS handles styling, and Swiper powers the project and testimonial galleries.

## Run locally

With Node.js and npm installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Update the portfolio

- Edit the section components in `app/components/` to change the content. `app/page.jsx` controls section order and `app/layout.jsx` defines the site metadata.
- Update the design in `public/assets/css/studio.css`. Navigation, theme, experience tabs, and the contact form use React client components.
- Replace images in `public/assets/img/`. Next.js serves these files directly.

Run `npm run build` to generate the production site in `out/`.
