import { Download, ExternalLink, MapPin } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { contactInfo } from '@/data/resume-data';
import { trackEvent } from '@/lib/insights';

const RESUME_PDF = '/resume.pdf';
const DOWNLOAD_NAME = 'Riya_Tiwari_Resume.pdf';

const ResumePage = () => {
  return (
    <PageShell
      label="~/resume"
      eyebrow="// resume"
      title={<>My resume, <span className="text-gradient-primary">right here.</span></>}
      subtitle="Read it right here, or download the PDF."
    >
      <div className="max-w-4xl mx-auto">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-tertiary/10 border border-tertiary/30 text-tertiary">
            <MapPin className="h-3 w-3" /> {contactInfo.location} · open to opportunities
          </span>
          <div className="flex gap-2">
            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full inline-flex items-center gap-2 text-sm border border-border/70 bg-background/60 hover:bg-muted/50 transition-colors"
            >
              <ExternalLink className="h-4 w-4" /> <span className="hidden sm:inline">Open PDF</span><span className="sm:hidden">PDF</span>
            </a>
            <a href={RESUME_PDF} download={DOWNLOAD_NAME} onClick={() => trackEvent('resume_download', 'resume page')} className="btn-primary-premium h-10 px-4 rounded-full inline-flex items-center gap-2 text-sm">
              <Download className="h-4 w-4" /> Download
            </a>
          </div>
        </div>

        {/* Paper */}
        <div data-ai-section="viewer" className="rounded-xl overflow-hidden bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
          <iframe
            src={`${RESUME_PDF}#view=FitH&toolbar=0`}
            title="Riya Tiwari resume"
            className="block w-full border-0 bg-white h-[75vh] sm:h-[1100px]"
          />
        </div>
      </div>
    </PageShell>
  );
};

export default ResumePage;
