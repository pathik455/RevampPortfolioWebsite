# Full-Stack Developer Portfolio

**[View the live portfolio on Vercel](https://revamp-portfolio-website.vercel.app/)**

A collection of my web projects, technical skills, education, work experience, and client testimonials.

## Design and technology

The design draws on Edocode’s green palette, with floating navigation, an animated portrait, and light and dark themes that remember your preference. The site serves Bricolage Grotesque, Inter, and JetBrains Mono locally.

Next.js 16 and React 19 generate the static site. Tailwind CSS 4 and custom CSS handle styling, and Swiper powers the project and testimonial galleries.

## Run locally

With Node.js and npm installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Update the portfolio

- Edit `index.html` to change the content. The Next.js page reads the same markup at build time.
- Update the design in `assets/css/studio.css` and interactions in `assets/js/main.js`.
- Replace images in `assets/img/`. The development and build scripts copy assets into `public/assets/` on startup.

Run `npm run build` to generate the production site in `out/`.
