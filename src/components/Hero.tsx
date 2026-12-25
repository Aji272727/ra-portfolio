import { ArrowRight, Calendar, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-[#EEF2F6] dark:bg-[#0F141C]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300 bg-white dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 px-3 py-1 rounded-full mb-6 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              Taking on select SaaS & automation builds
            </div>

            <h1 className="font-display font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-6">
              Software and automation that take busywork off your team’s plate.
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed max-w-2xl mb-8">
              I’m Reale Abil. I design and ship custom SaaS platforms, AI receptionists, and CRM workflows so service businesses can respond faster, close more leads, and run leaner operations.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 mb-6">
              <a
                href="https://calendar.app.google/s8aw7EnS9FAKXbrj6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3.5 rounded-lg shadow-sm transition-colors"
              >
                <Calendar size={16} />
                Book a Strategy Call
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-[#1A222E] hover:bg-slate-50 dark:hover:bg-[#232D3D] text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
              >
                See Selected Work
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Quiet secondary links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <span>Based in Cebu City, Philippines · Working globally</span>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
              <a
                href="/Reale_Abil_CV.pdf"
                download="Reale_Abil_CV.pdf"
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline underline-offset-4 transition-colors"
              >
                <FileText size={13} />
                Download CV
              </a>
            </div>
          </div>

          {/* Right: Clean Featured Product Preview + Founder Card */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-[#1A222E] border border-slate-300/75 dark:border-slate-700/70 rounded-2xl p-4 shadow-card dark:shadow-none">
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white aspect-[16/10] flex items-center justify-center p-1">
                <img
                  src="/crba-admin-dashboard.png"
                  alt="Car Rental Business Automation admin dashboard"
                  className="w-full h-full object-contain object-center"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/portrait.jpg"
                    alt="Reale Abil"
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-600 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      Featured: Car Rental Suite
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      Booking portal, CRM, Stripe & AI receptionist
                    </p>
                  </div>
                </div>
                <a
                  href="#portfolio"
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap"
                >
                  Details →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
