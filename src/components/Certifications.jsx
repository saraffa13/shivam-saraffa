import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Download } from 'lucide-react';
import claudeCertificate from '../assets/claude_certified_architect.pdf';
import certificatePreview from '../assets/claude_certified_architect.png';

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="page-section certifications-section flex scroll-mt-16 flex-col justify-center bg-surface py-32 lg:py-40"
    >
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">Continued Learning</p>
          <h2 id="certifications-heading" className="font-display text-3xl font-bold tracking-tight text-on-surface">
            Certifications
          </h2>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="rounded-xl border border-primary/30 bg-surface-container p-6 sm:p-8">
            <span className="mb-6 inline-flex rounded-xl bg-primary/10 p-4 text-primary">
              <Award size={32} aria-hidden="true" />
            </span>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">Claude</p>
            <h3 className="font-display text-2xl font-semibold text-on-surface">Claude Certified Architect</h3>
            <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
              My latest certification in building with Claude. View the credential on Credly or download
              a copy of the certificate.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.credly.com/badges/12b6d541-99b5-45d6-b162-165c1d214661"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)' }}
              >
                View on Credly <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={claudeCertificate}
                download="Shivam_Kumar_Saraffa_Claude_Certified_Architect.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-outline-variant px-4 py-3 text-sm font-semibold text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
              >
                <Download size={16} aria-hidden="true" /> Download PDF
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container">
            <div className="border-b border-outline-variant px-5 py-4">
              <p className="text-sm font-semibold text-on-surface">Certificate preview</p>
            </div>
            <img
              src={certificatePreview}
              alt="Claude Certified Architect - Foundations certificate issued to Shivam Saraffa"
              width={2000}
              height={1546}
              loading="lazy"
              className="block h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
