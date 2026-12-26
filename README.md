# Portfolio

Personal site of Alexandru Solovei Popa, M.Sc. Computer Science and Technology student and full-stack / AI software engineer: five
projects with interactive previews and a case study each, plus work experience, studies and languages. In English and
Spanish, light and dark. Static, with no backend, cookies or tracking.

![Social preview of the site](public/og.png)

## Update the content

All the text, links and projects are in **[`src/data/profile.ts`](src/data/profile.ts)**, in English and Spanish. You
never need to touch a component.

### Update the CV

The CV buttons download `public/Alexandru-Solovei-CV-EN.pdf` or `public/Alexandru-Solovei-CV-ES.pdf`, depending on the
language. To update them, replace the two files and keep their names. Use only the **public version**, without ID number
(DNI), phone, date of birth or street address.

The paths are in `cv` in `src/data/profile.ts`. If you set it to `null`, the buttons open an email that asks for the CV.

Everything in `public/` goes online. `npm test` fails if there is a PDF there that no button links to.

## Run it

Needs Node.js 22.18 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run typecheck` | TypeScript in strict mode |
| `npm test` | Content checks and interaction tests (Vitest) |
| `npm run build` | Type check and production build into `dist/` |
| `npm run preview` | Serves `dist/` |

## Deploy

`dist/` uses relative URLs, so the same build works on a domain or in a subfolder.

- **GitHub Pages:** in *Settings > Pages*, set the source to *GitHub Actions*. Every push to `main` then deploys the
  site. You can also run **Deploy to GitHub Pages** from the *Actions* tab. It sets `VITE_SITE_URL` by itself.
- **Vercel or Cloudflare Pages:** import the repository. Build command `npm run build`, output directory `dist`. Set
  `VITE_SITE_URL` to the final address; only the social preview image uses it.

Add `?lang=es` to the address to share the site in Spanish.

## How it is built

React 19, TypeScript, Vite and Tailwind CSS 4, with self-hosted fonts.

```
src/data/profile.ts    All the content, typed by types.ts
src/components/        One file per section, plus the device frames and the drawer
src/lib/               Language, theme and the What-If model
src/test/              Vitest and Testing Library
public/previews/       Screenshots of the projects
```

- **Previews.** The phone and laptop screens are real screenshots of the apps running with sample data. The HCAI AutoML
  preview is a small simulator written for this site: a logistic regression whose bars are its exact SHAP values.
  Its data is made up, and the page says so.
- **Translations.** Every string is an `{ en, es }` pair, so a missing translation does not compile.
- **Accessibility.** The case study drawer traps focus, closes with `Esc` and returns focus to its button. Previews work
  with the arrow keys, and animations respect `prefers-reduced-motion`.

## License

[MIT](LICENSE)
