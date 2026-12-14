// Share-preview (Open Graph) data for every route, built from the same data
// file the site renders. Used by generate-images.mjs (local, renders the
// cards) and prerender-meta.mjs (runs after `vite build`).
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const SITE_URL = 'https://riyatiwari.vercel.app';
export const SITE_NAME = 'Riya Tiwari | .NET Full Stack Developer';

async function loadData() {
  const out = await build({
    stdin: {
      contents: `export * from './src/data/resume-data.ts';`,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const code = out.outputFiles[0].text;
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}

const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/[\s,.;:]+\S*$/, '') + '…' : s);

export async function getRoutes() {
  const { projectsData, experienceData, bioData } = await loadData();
  const companies = experienceData.map((e) => e.company.replace(/\s*(Solution\s+)?(Software\s+India\s+)?Pvt\.? Ltd\.?$/, ''));

  const pages = [
    {
      path: '/', key: 'home', variant: 'home',
      title: 'Riya Tiwari | .NET Full Stack Developer | C#, ASP.NET Core, Angular',
      description: '.NET Full Stack Developer building scalable web and desktop applications with .NET MVC, ASP.NET Core, C#, Angular and SQL Server. Founder & CFO of Tiffin Wale.',
      card: { eyebrow: 'Portfolio', title: '.NET Full Stack Developer', subtitle: '', chips: [] },
    },
    {
      path: '/about', key: 'about',
      title: 'About Riya Tiwari | .NET Full Stack Developer',
      description: bioData.summary,
      card: {
        eyebrow: 'About',
        title: '.NET developer and startup founder',
        subtitle: 'Scalable web and desktop apps with C#, ASP.NET Core and Angular, plus Founder & CFO of Tiffin Wale.',
        chips: ['C#', '.NET MVC', 'ASP.NET Core', 'Angular', 'SQL Server'],
        metrics: bioData.stats.slice(0, 3),
      },
    },
    {
      path: '/journey', key: 'journey',
      title: 'Career Journey | Riya Tiwari',
      description: `Roles, results and education across ${companies.slice(0, 3).join(', ')} and more.`,
      card: { eyebrow: 'Career journey', title: 'From .NET intern to founder', subtitle: companies.join('  ·  '), chips: ['.NET', 'C#', 'Angular', 'Startups'] },
    },
    {
      path: '/work', key: 'work',
      title: 'Projects | Riya Tiwari',
      description: `${projectsData.length} projects: a POS system, an airline reservation system, a real-time chat app and Google Cloud work.`,
      card: { eyebrow: 'Selected work', title: `${projectsData.length} projects built with .NET, C# and Angular`, subtitle: 'POS, airline reservations, real-time chat and Google Cloud.', chips: ['.NET', 'C#', 'Angular', 'WebSocket', 'Google Cloud'] },
    },
    {
      path: '/resume', key: 'resume',
      title: 'Resume | Riya Tiwari, .NET Full Stack Developer',
      description: 'View or download the resume of Riya Tiwari, .NET Full Stack Developer based in Ahmedabad.',
      card: { eyebrow: 'Resume', title: '.NET Full Stack Developer', subtitle: 'View it online or download the PDF.', chips: ['C#', '.NET MVC', 'ASP.NET Core', 'Angular', 'SQL Server', 'Azure'] },
    },
    {
      path: '/contact', key: 'contact',
      title: 'Contact Riya Tiwari | .NET Full Stack Developer',
      description: 'Open to full-time .NET roles, freelance projects, technical consultations and collaborations.',
      card: { eyebrow: 'Contact', title: "Let's build something together", subtitle: 'Open to full-time .NET roles, freelance projects and collaborations.', chips: ['Full-time', 'Freelance', 'Consulting', 'Ahmedabad, India'] },
    },
  ];

  for (const p of projectsData) {
    pages.push({
      path: `/project/${p.slug}`, key: `project-${p.slug}`,
      title: `${p.title} | Riya Tiwari`,
      description: clip(p.subtitle ? `${p.subtitle}. ${p.description}` : p.description, 200),
      card: {
        eyebrow: `Project  ·  ${p.period}`,
        title: p.title,
        subtitle: p.subtitle || clip(p.description, 120),
        chips: p.technologies.slice(0, 6).map((t) => t.name),
        metrics: (p.metrics || []).slice(0, 3),
      },
    });
  }

  return pages.map((p) => ({ ...p, image: `/og/${p.key}.jpg` }));
}
