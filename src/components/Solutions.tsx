import {
  UserCheck,
  Workflow,
  PhoneCall,
  Boxes,
  TrendingUp,
  Code2,
} from 'lucide-react';

export default function Solutions() {
  const solutions = [
    {
      title: 'Lead Generation & Routing',
      description:
        'Capture, qualify, and assign incoming inquiries automatically so prospects get a reply in under a minute.',
      outcome: 'Higher lead response rates and less time chasing unqualified inquiries.',
      icon: <UserCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      title: 'CRM & Pipeline Sync',
      description:
        'Keep HubSpot, GoHighLevel, spreadsheets, and internal databases in sync without duplicate entries or broken handoffs.',
      outcome: 'Clean, up-to-date sales pipelines across your entire team.',
      icon: <Workflow className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      title: 'AI Voice & Chat Assistants',
      description:
        'Deploy natural voice receptionists (Vapi, ElevenLabs) and chat assistants backed by your business knowledge base.',
      outcome: 'Answers common questions and books appointments 24/7 — even after hours.',
      icon: <PhoneCall className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      title: 'Back-Office Automation',
      description:
        'Replace copy-pasting, PDF formatting, invoicing, and follow-up reminders with reliable n8n and Zapier workflows.',
      outcome: 'Saves teams 15–20+ hours a week of repetitive admin work.',
      icon: <Boxes className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      title: 'Reporting & Dashboards',
      description:
        'Pull operational metrics straight into clean dashboards and send weekly summaries to Slack or email automatically.',
      outcome: 'Clear visibility into bookings, revenue, and pipeline without manual spreadsheets.',
      icon: <TrendingUp className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
    {
      title: 'Custom SaaS & API Integrations',
      description:
        'Build tailored client portals, admin dashboards, Stripe billing flows, and custom API middleware for your business.',
      outcome: 'Turn manual services into repeatable, scalable software products.',
      icon: <Code2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
    },
  ];

  return (
    <section id="solutions" className="py-20 md:py-24 bg-[#E3E8EF] dark:bg-[#151B24] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
            What I build
          </p>
          <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
            Practical services focused on measurable ROI
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
            Every engagement starts with a clear bottleneck and ends with a reliable system your team actually uses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((sol) => (
            <div
              key={sol.title}
              className="surface-card surface-card-hover rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/70 flex items-center justify-center mb-5">
                  {sol.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-100 mb-2.5">
                  {sol.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {sol.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-700/70">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Result</p>
                <p className="text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                  {sol.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
