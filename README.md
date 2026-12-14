# Riya Tiwari: Portfolio

Personal portfolio of **Riya Tiwari**, .NET Full Stack Developer (C#, ASP.NET Core, Angular, SQL Server) and Founder & CFO of Tiffin Wale.

**Live:** [riya-tiwarii-portfolio.vercel.app](https://riya-tiwarii-portfolio.vercel.app)

## Pages

| Route | What's there |
|---|---|
| `/` | Hero, highlights, featured projects |
| `/about` | Bio, strengths, skills |
| `/journey` | Experience, education, certifications |
| `/work` | All projects, with `/project/:slug` detail pages |
| `/resume` | Resume viewer with PDF download |
| `/contact` | Contact form (saved to Firebase Firestore) |
| `/contacted`, `/project/contacted` | Admin views of contact submissions and project queries |

## Stack

Vite, React 18, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Firebase (Firestore + Analytics), deployed on Vercel.

## Run locally

```bash
yarn install
yarn dev
```

Content lives in `src/data/resume-data.ts`; the resume PDF is `public/resume.pdf`.
