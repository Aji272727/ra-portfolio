import {
  FileText,
  Brain,
  Users,
  Mail,
  MessageSquare,
  Database,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

export default function WorkflowShowcase() {
  const trigger = {
    title: 'Lead Form',
    desc: 'Customer submits an inquiry from your site, ads, or chat.',
    icon: <FileText size={18} className="text-emerald-700 dark:text-emerald-400" />,
  };

  const processor = {
    title: 'AI Qualification',
    desc: 'Extracts needs, checks fit, and scores intent with Gemini or GPT.',
    icon: <Brain size={18} className="text-emerald-700 dark:text-emerald-400" />,
  };

  const branches = [
    {
      title: 'CRM Update',
      desc: 'Creates or updates the deal in HubSpot or GoHighLevel.',
      icon: <Users size={16} className="text-emerald-700 dark:text-emerald-400" />,
      next: {
        title: 'Live Dashboard',
        desc: 'Tracks conversion rates and response speed.',
        icon: <BarChart3 size={16} className="text-slate-700 dark:text-slate-300" />,
      },
    },
    {
      title: 'Tailored Follow-up',
      desc: 'Sends a personalized reply or booking link immediately.',
      icon: <Mail size={16} className="text-emerald-700 dark:text-emerald-400" />,
      next: null,
    },
    {
      title: 'Team Alert',
      desc: 'Notifies the right rep in Slack with full context.',
      icon: <MessageSquare size={16} className="text-emerald-700 dark:text-emerald-400" />,
      next: {
        title: 'Database Log',
        desc: 'Archives the full interaction in PostgreSQL.',
        icon: <Database size={16} className="text-slate-700 dark:text-slate-300" />,
      },
    },
  ];

  return (
    <section id="workflow" className="py-20 md:py-24 bg-[#E3E8EF] dark:bg-[#151B24] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
            Example architecture
          </p>
          <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
            How a single lead flows end to end
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
            One submission kicks off qualification, CRM syncing, personalized outreach, and reporting automatically — in seconds instead of hours.
          </p>
        </div>

        {/* Clean Responsive Flow Diagram */}
        <div className="bg-[#EEF2F6] dark:bg-[#0F141C] border border-slate-300/80 dark:border-slate-800 rounded-2xl p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Step 1: Trigger */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-[#1A222E] border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/70">
                    {trigger.icon}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    1. Trigger
                  </span>
                </div>
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {trigger.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{trigger.desc}</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden lg:flex lg:col-span-1 justify-center text-slate-300 dark:text-slate-600">
              <ArrowRight size={20} />
            </div>

            {/* Step 2: AI Qualification */}
            <div className="lg:col-span-3">
              <div className="bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="p-2 rounded-lg bg-white dark:bg-[#1A222E] border border-emerald-200 dark:border-emerald-800">
                    {processor.icon}
                  </span>
                  <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide">
                    2. Decision
                  </span>
                </div>
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {processor.title}
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{processor.desc}</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden lg:flex lg:col-span-1 justify-center text-slate-300 dark:text-slate-600">
              <ArrowRight size={20} />
            </div>

            {/* Step 3: Parallel Actions */}
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                3. Parallel actions
              </p>
              {branches.map((branch) => (
                <div
                  key={branch.title}
                  className="bg-white dark:bg-[#1A222E] border border-slate-200 dark:border-slate-700 rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/70 mt-0.5 flex-shrink-0">
                      {branch.icon}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {branch.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                        {branch.desc}
                      </p>
                      {branch.next && (
                        <div className="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-700/70 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <ArrowRight size={12} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                          <span className="font-medium text-slate-700 dark:text-slate-200">{branch.next.title}:</span>
                          <span className="truncate">{branch.next.desc}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
