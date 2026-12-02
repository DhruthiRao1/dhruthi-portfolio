# Dhruthi S — Portfolio

React + TypeScript + Tailwind CSS + GSAP (ScrollTrigger), built with Vite.

## Run it
```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/
```

## Add your AI clips
Save them in the main folder (next to App.tsx) with these names:
- `work.mp4` – typing with headphones on (loops)
- `left.mp4` – looks to her left
- `right.mp4` – looks to her right
- `hello.mp4` – takes headphones off, smiles, waves
- `orbit.mp4` – camera circles 360° around her (scrubbed by scroll)

Replace a file with the same name to change a clip.
Before going live, set `SHOW_STUDIO = false` in `data.ts`.

## Edit content
All text, projects, jobs and skills live in `data.ts`.

## Deploy
Push to GitHub, then import the repo on vercel.com (framework: Vite). Or drag the `dist/` folder onto app.netlify.com/drop.
