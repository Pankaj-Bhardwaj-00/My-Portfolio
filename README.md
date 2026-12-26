# Pankaj Bhardwaj — 3D Developer Portfolio

A responsive, futuristic dark portfolio built with React, Vite, Three.js via React Three Fiber, Drei and Framer Motion.

## 1. Requirements
- Node.js (LTS recommended)
- VS Code
- Internet connection for Google Fonts (optional)

## 2. Run in VS Code
1. Extract `pankaj-3d-portfolio.zip`.
2. Open the extracted `pankaj-3d-portfolio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## 3. Build for production

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## 4. Personalise before publishing
Open `src/App.jsx` and update:
- `profile.email`, `profile.linkedin`, `profile.github`
- `experiences` dates and descriptions
- `skills` and `projects`
- Add real repository/demo links to project cards when available

The project cards currently describe the work but do not link to invented repositories or live demos. Add your actual URLs before publishing.

## 5. Deploy
Push the project to GitHub and import the repository into Vercel. Use the default Vite build settings:
- Build command: `npm run build`
- Output directory: `dist`

## Notes
- The 3D hero uses a procedural Torus Knot, particles and star field; no external 3D model is required.
- This is a portfolio starter based on the supplied CV details. Review dates, role names and descriptions for accuracy before making the site public.
