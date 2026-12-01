# Sabarish S — Portfolio

Personal portfolio of **Sabarish S**, B.Sc. Computer Science (AI & ML) graduate and Python developer.

Built with **React + Vite + Tailwind CSS**: dark glass UI with an orange accent, a canvas
"neural network" hero, mouse-follow 3D card tilt, scroll reveals, project and certificate viewers.

## Run locally

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit the content

Everything shown on the site (bio, education, skills, projects, certificates, contact) lives in
[`src/data/portfolio.js`](src/data/portfolio.js). Images are in `public/assets/`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
GitHub Pages. In the repo, set **Settings → Pages → Source** to **GitHub Actions** once.

## Structure

```
src/
  data/portfolio.js        all content
  hooks/useEffects3D.js    card tilt, scroll reveal, progress bar
  components/              Navbar, Hero, HeroCanvas, Marquee, About, Skills,
                           Projects, Certificates, Process, Contact, Footer
```
