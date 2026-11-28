# Harshiga — Portfolio (React + Vite)

## Run it
```bash
npm install
npm run dev        # development at http://localhost:5173
npm run build      # production build in /dist
```

## Edit your content
Everything (name, links, skills, projects, certificates, LeetCode badges, contact details) is in `src/data.js`.
- Replace the placeholder GitHub / LeetCode / LinkedIn URLs, email, phone and city.
- Put your CV in `public/Harshiga_CV.pdf` for the Download CV button.
- Colors and layout are in `src/styles.css`.

## Structure
`src/components/` — Stars, Cursor, Loader, Navbar, Hero (+HeroCanvas, Counter), About, Skills, Projects (galaxy),
Certificates, LeetCode, Contact, Footer · `src/hooks/useReveal.js` — scroll-reveal animation.
