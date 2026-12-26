# vitorhmina.github.io

My portfolio: [vitorhmina.github.io](https://vitorhmina.github.io/). It has my projects, experience, education and CV.

Built with Next.js and TypeScript, exported as a static site, with plain CSS for the design. It has a light and a dark theme.

The content is separate from the components: projects, experience and education are JSON files in `data/`, and the rest of the text is in `data/site.ts`. To add a project, add it to `data/projects.json`. The page order follows the file, and the categories and pages update on their own.

Every push to `main` is linted, built and deployed to GitHub Pages by GitHub Actions.

To run it locally:

```bash
npm ci
npm run dev
```
