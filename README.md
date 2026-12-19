# Prabesh Kattel · Portfolio

A personal portfolio built with React, Vite and Framer Motion.

## Features

- Animated hero with a typewriter title, word-by-word reveal, parallax photo and animated counters
- Scroll progress bar, cursor glow and magnetic buttons on desktop
- Infinite skills ticker, 3D tilt cards and card sheen on hover
- Experience timeline whose rail fills as you scroll
- In-page resume viewer with a download option
- Contact form with inline success and error messages
- Respects the visitor's reduced-motion setting

## Getting started

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Editing content

All text, projects, experience, certifications and activities live in `src/data/constants.js`.
Images are in `src/assets/`, logos in `public/logos/`, and the resume PDF is `public/Resume.pdf`.

## Contact form

The form posts to `/api/contact`, a Vercel serverless function (`api/contact.js`) that sends mail through [Resend](https://resend.com).
Set `RESEND_API_KEY` in your environment. Because the endpoint is a serverless function, test it with `vercel dev`; plain `npm run dev` serves only the frontend.
