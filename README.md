<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/cover.png" />
    <img src="docs/cover.gif" width="100%" alt="lhducc — The Art of Curiosity. Curious by nature. Engineer by choice. A wave of jade particles forms a portrait of Le Hong Duc." />
  </picture>
</p>

<p align="center">
  <strong>Le Hong Duc</strong> &nbsp;·&nbsp; Software Engineering &amp; Creative Coding
</p>

<p align="center">
  <a href="#selected-work">Selected work</a> &nbsp;·&nbsp;
  <a href="#behind-the-scenes">Behind the scenes</a> &nbsp;·&nbsp;
  <a href="#run-locally">Run locally</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/lehongduc0401/">LinkedIn</a>
</p>

# What if a wave could turn into a face?

That question is where my portfolio started. As you scroll, a wave of particles settles into my portrait. Keep scrolling and the portrait breaks into the logos of the tools I use.

Pick a logo to read how I’ve used that tool. Some of those stories lead straight to the projects below.

## Selected work

I gave each project a shape. In the portfolio, the strands part to reveal a screenshot or a short demo. Here, each shape takes you to the source.

<table>
  <tr>
    <td align="center" width="25%"><a href="https://github.com/lhducc/cognia"><img src="docs/cognia.jpg" width="100%" alt="A knot" /></a></td>
    <td align="center" width="25%"><a href="https://github.com/lhducc/mimi-ai"><img src="docs/mimi.jpg" width="100%" alt="A voice waveform" /></a></td>
    <td align="center" width="25%"><a href="https://github.com/lhducc/edu-path-ai"><img src="docs/edupath.jpg" width="100%" alt="An open book" /></a></td>
    <td align="center" width="25%"><a href="https://github.com/lhducc/mental-model-first"><img src="docs/mmf.jpg" width="100%" alt="A continuous loop" /></a></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://github.com/lhducc/cognia"><strong>Cognia</strong></a></td>
    <td align="center" width="25%"><a href="https://github.com/lhducc/mimi-ai"><strong>MiMi</strong></a></td>
    <td align="center" width="25%"><a href="https://github.com/lhducc/edu-path-ai"><strong>EduPath</strong></a></td>
    <td align="center" width="25%"><a href="https://github.com/lhducc/mental-model-first"><strong>Mental Model First</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="25%">Train for logic tests with step-by-step help.</td>
    <td align="center" width="25%">Order a drink or book a movie by voice.</td>
    <td align="center" width="25%">Study with AI and track class goals.</td>
    <td align="center" width="25%">Learn new ideas with hands-on demos.</td>
  </tr>
</table>

## Behind the scenes

The trickiest part was getting the particles and logos to meet. Three.js draws the portrait in WebGL, while a separate canvas draws the logos. Both follow the same scroll position, so you can reverse the transition halfway through.

- **Wave to portrait.** [silk.js](src/graphics/silk.js) loads the portrait coordinates from [origin.bin](src/assets/origin.bin). The vertex shader moves the nearest strands into place first, leaving a trail of finer particles.
- **Portrait to figure.** [body.js](src/graphics/body.js) arranges the logos into a human silhouette. [organism.js](src/graphics/organism.js) pairs patches of the face with their destination logos and shares the timing between the two canvases.
- **Figure to work.** [Work.jsx](src/components/Work.jsx) tracks the selected project and its preview. The shader reshapes the same strands into a knot, a waveform, a book or a loop.

[main.jsx](src/main.jsx) connects the React sections to the scene and checks the system’s reduced motion preference.

## Run locally

Use **Node.js 22** and **npm**. From the repository root, run

```sh
npm ci
npm run dev
```

Open the URL Vite prints in the terminal. No API keys or backend services are required.

<details>
<summary><strong>Build and preview for production</strong></summary>

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` at the root of a static site. Project media uses root-relative paths under `/projects/`.

</details>

---

Manrope and IBM Plex Mono via Fontsource · Icons from React Icons, LobeHub and [Devicon](public/devicon-license.txt) · Logos and demos from the featured projects
