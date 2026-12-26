# My portfolio website

This is my personal portfolio, built with React and Tailwind CSS. I use it to share my studies and the projects I'm working on in Python, AI, data analysis and game development.

## Run locally

You'll need Node.js and npm.

```bash
npm ci
npm start
```

Open http://localhost:3000 in your browser.

## Build and test

```bash
npm run build
npm test -- --watchAll=false
```

The production website is generated in the `build` folder. For Netlify, use `npm run build` as the build command and `build` as the publish directory.

## Editing the site

- `src/Pages/Home.jsx`: introduction
- `src/Pages/About.jsx`: education and skills
- `src/Pages/Projects.jsx`: project descriptions and links
- `src/Pages/Contact.jsx`: contact information and form
- `public/assets/`: project screenshots

The contact form uses Web3Forms. It keeps my original access key. Check that the key still delivers messages to the right inbox before deploying. The direct email link is also available.

## GitHub

To update an existing clone, copy these project files into the cloned repository (keep its hidden `.git` folder), then run:

```bash
git add .
git commit -m "Update portfolio with current studies and projects"
git push
```

The ZIP does not include `node_modules` or Git history. Install dependencies with `npm ci`.
