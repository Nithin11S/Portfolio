# Nithin S — Portfolio

A React portfolio site with resume content, GitHub & LinkedIn links, and responsive styling.

## Run locally

```bash
cd portfolio-app
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output is in `dist/`. Deploy to Vercel, Netlify, or GitHub Pages.

## Update your LinkedIn URL

If your LinkedIn profile URL is different from `https://www.linkedin.com/in/nithin-s`, update it in:

- `src/components/Hero.jsx` (LINKEDIN_URL)
- `src/components/About.jsx` (LINKEDIN_URL)
- `src/components/Footer.jsx` (LINKEDIN_URL)

Replace with your full profile URL (e.g. `https://www.linkedin.com/in/your-username`).
