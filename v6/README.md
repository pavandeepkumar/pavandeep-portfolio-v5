# Pavandeep Kumar portfolio v6

This standalone static site lives beside the existing v5 source. It takes no build inputs from v5. From the repository root, use Node.js 22.12+ and run `npm --prefix v6 run dev` to build and preview at http://127.0.0.1:3001/. The preview uses Vite, available in the parent project. Install the development dependencies in v6 if using it separately. Run `npm --prefix v6 run build` again after changes and refresh the preview.

## Editing

- `build.mjs` contains the page templates, profile and career information, canonical domain and sitemap generation.
- `stories.mjs` holds project summaries and the three-step explanations. The first three entries appear on the homepage. Each project uses three consecutive illustrations in workflow.webp, in story order.
- `examples.mjs` contains illustrative values for the two states of each interactive walkthrough.
- `projects.json` contains the technical details copied from v5 at the time of the redesign. Keep project IDs stable.
- `assets/` contains local fonts, images, styles and browser interactions. The PNG originals are retained for future use. The build ships WebP.
- `step-icons.json` holds the inline Lucide icons used in the case studies. License files ship with the static assets.

## Static hosting

Use `v6` as the project directory, `npm run build` as the build command and `dist` as the output directory. The production links assume the domain root at https://pavandeep.in/. Each route has its own index.html. Preserve directory URLs and avoid a blanket rewrite to the homepage. Verify the public contact information, availability, résumé permissions and project descriptions before publishing. After deployment, the sitemap URL is https://pavandeep.in/sitemap.xml.

