import { CheckCircle2, FileText } from 'lucide-react';

export default function About() {
  const points = [
    {
      title: 'Who I work with',
      desc: 'Service businesses, founders, and small teams tired of losing leads to slow follow-ups and messy spreadsheets.',
    },
    {
      title: 'What I focus on',
      desc: 'Custom SaaS apps, client portals, n8n/Zapier automation, and practical AI voice or chat assistants that plug into your existing CRM.',
    },
    {
      title: 'How I think about builds',
      desc: 'Simple, maintainable systems beat flashy demos. You get clean ownership, clear docs, and measurable time saved.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-24 bg-[#E3E8EF] dark:bg-[#151B24] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="bg-white dark:bg-[#1A222E] border border-slate-300/75 dark:border-slate-700/70 p-3 rounded-2xl shadow-card dark:shadow-none max-w-sm w-full">
              <img
                src="/portrait.jpg"
                alt="Reale Abil — SaaS Builder and AI Automation Specialist"
                className="w-full aspect-square object-cover rounded-xl"
              />
              <div className="pt-3 px-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-100">Reale Abil</span>
                <span>Cebu City, Philippines</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
                About
              </p>
              <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
                A builder who cares about operations, not just code
              </h2>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              I’m Reale Abil — founder-minded engineer and automation specialist behind raabil.com. I help businesses turn repetitive manual workflows into reliable software and background automation that run quietly every day.
            </p>

            <div className="space-y-5 pt-4 border-t border-slate-300/60 dark:border-slate-700/70">
              {points.map((point) => (
                <div key={point.title} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-100">
                      {point.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-sm">
              <a
                href="/Reale_Abil_CV.pdf"
                download="Reale_Abil_CV.pdf"
                className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline underline-offset-4 transition-colors"
              >
                <FileText size={14} />
                Full CV (PDF)
              </a>
              <a
                href="/Reale_Abil_ATS_CV.pdf"
                download="Reale_Abil_ATS_CV.pdf"
                className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline underline-offset-4 transition-colors"
              >
                <FileText size={14} />
                ATS-friendly CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
