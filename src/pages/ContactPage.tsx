import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap, Briefcase, Globe2 } from 'lucide-react';
import PageShell from '@/components/PageShell';
import Contact from '@/components/Contact';
import { contactInfo } from '@/data/resume-data';

const ContactPage = () => {
  return (
    <PageShell
      label="~/contact"
      eyebrow="// say.hi"
      title={<>Let's build something <span className="text-gradient-primary">together.</span></>}
      subtitle="Open to full-time .NET roles, freelance projects, technical consultations and collaborations on new ideas."
    >
      <section data-ai-section="availability" className="max-w-5xl mx-auto mb-10 grid sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-tertiary/30 bg-tertiary/10 p-4">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-tertiary">
            <Zap className="h-3.5 w-3.5 fill-current" /> Availability
          </div>
          <div className="mt-1.5 font-heading font-bold text-lg">Open to opportunities</div>
          <div className="text-sm text-muted-foreground">Usually replies within a day</div>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-4">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
            <Briefcase className="h-3.5 w-3.5 text-primary" /> Open to
          </div>
          <div className="mt-1.5 font-heading font-bold text-lg">Full-time · Freelance</div>
          <div className="text-sm text-muted-foreground">.NET, C#, Angular and SQL Server work</div>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-4">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
            <Globe2 className="h-3.5 w-3.5 text-secondary" /> Based in
          </div>
          <div className="mt-1.5 font-heading font-bold text-lg">{contactInfo.location.replace(', India', '')}</div>
          <Link to="/work" className="text-sm text-primary inline-flex items-center gap-1">
            See my projects first <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
      <div data-ai-section="form">
        <Contact />
      </div>
    </PageShell>
  );
};

export default ContactPage;
