# Hazeeb Ahamed Portfolio

Next.js App Router, TypeScript, Tailwind CSS v4, Motion and Lucide. CSS-only 3D hero. No backend or environment variables needed.

## Local setup
Install Node.js 22 LTS or newer supported LTS, Git, and VS Code. Open this folder in VS Code. Run `npm install`, then `npm run dev`. Open http://localhost:3000. Run `npm run build` and `npm run typecheck` before publishing.

## Customize
- `components/data.ts`: profile, skills and project URLs.
- `components/Portfolio.tsx`: page sections, terminal, layout.
- `app/globals.css`: colors and responsive design.
- `app/layout.tsx`: title and description.
- `public/cv.pdf`: public CV, reference section removed. Review personal contact info before deployment. Replace this file with a public-safe CV if needed.
- Project visuals are abstract illustrations, not screenshots. Replace project-art blocks with actual screenshots if desired.
- Contact links use email directly; no form backend or tracking. Demo links come from the CV and were not checked for uptime.

## Deploy
Create an empty GitHub repository called hazeeb-portfolio. In the project directory:

```
git init
git add .
git commit -m "Build personal developer portfolio"
git branch -M main
git remote add origin https://github.com/hazeebahamed/hazeeb-portfolio.git
git push -u origin main
```
Sign into https://vercel.com with GitHub, choose Add New > Project, import your repository, retain Next.js defaults and click Deploy. Review the generated URL on desktop and mobile.
