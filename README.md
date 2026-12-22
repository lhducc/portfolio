# The Art of Curiosity

Le Hong Duc’s interactive portfolio, built with React, Three.js and Vite.

Scroll through a particle portrait, a figure assembled from technology logos, and four projects. Each project has a distinct 3D shape that opens into a product preview.

## Run locally

Use Node.js 22 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No API keys or backend services are required.

## Production build

```sh
npm run build
npm run preview
```

Serve the contents of `dist/` at the root of a static site. The project previews use root-relative URLs.

## Source layout

| Path | Contents |
| --- | --- |
| `src/main.jsx` | Page structure, navigation and scene lifecycle |
| `src/components/` | Chapter headings, skills browser and project previews |
| `src/graphics/` | Particle shaders, portrait transitions and logo placement |
| `src/data/` | Skills, descriptions and related project links |
| `src/assets/` | Bundled icons and precomputed portrait geometry |
| `src/styles/` | Global styles and section layouts |
| `public/projects/` | Project logos, screenshots and demo media |

## Selected projects

- [Cognia](https://github.com/lhducc/cognia) helps candidates prepare for cognitive ability tests.
- [MiMi](https://github.com/lhducc/mimi-ai) uses voice commands for everyday tasks.
- [EduPath](https://github.com/lhducc/edu-path-ai) supports students and teachers with AI-assisted learning and assessments.
- [Mental Model First](https://github.com/lhducc/mental-model-first) helps AI agents explain concepts with examples and interactive visuals.

## Credits

Typography uses Manrope and IBM Plex Mono via Fontsource. Icons come from React Icons, LobeHub and [Devicon](public/devicon-license.txt). Project logos and demo media come from the linked projects.
