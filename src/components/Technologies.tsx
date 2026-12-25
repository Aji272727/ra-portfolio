import { Bot, Cpu, Cloud, Link2, BarChart3, Sparkles } from 'lucide-react';

export default function Technologies() {
  const groups = [
    {
      title: 'SaaS Development',
      icon: <Cloud className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
      desc: 'Full-stack portals, internal tools, and subscription platforms built to launch cleanly and scale.',
      items: [
        'Custom SaaS Platforms',
        'Client Portals',
        'Admin Dashboards',
        'Multi-tenant Apps',
        'Stripe Subscriptions & Billing',
        'Internal Business Tools',
      ],
    },
    {
      title: 'Workflow Automation',
      icon: <Cpu className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
      desc: 'Reliable pipelines connecting your CRM, inbox, spreadsheets, and fulfillment tools.',
      items: [
        'n8n Workflows',
        'Zapier Automations',
        'CRM Automation',
        'Lead Generation Pipelines',
        'Approval Workflows',
        'Data Sync',
      ],
    },
    {
      title: 'AI Agents & Assistants',
      icon: <Bot className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
      desc: 'Practical voice and chat assistants grounded in your business data and connected to real calendars.',
      items: [
        'Voice AI Receptionists',
        'AI Chatbots',
        'Customer Support Agents',
        'Sales Assistants',
        'Knowledge Base (RAG)',
      ],
    },
    {
      title: 'AI Integration',
      icon: <Sparkles className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
      desc: 'LLM features embedded directly inside existing workflows without hype or brittle prompts.',
      items: [
        'OpenAI, Claude & Gemini',
        'Document Parsing',
        'Automated Email Drafting',
        'Lead Scoring',
        'Prompt Design',
      ],
    },
    {
      title: 'Integrations & APIs',
      icon: <Link2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
      desc: 'Clean connections between the tools your team already pays for.',
      items: [
        'REST APIs & Webhooks',
        'GoHighLevel',
        'HubSpot',
        'Stripe & QuickBooks',
        'Google Workspace',
        'Slack & Twilio',
      ],
    },
    {
      title: 'Data & Reporting',
      icon: <BarChart3 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
      desc: 'Structured databases and automated reporting so decisions are based on real numbers.',
      items: [
        'PostgreSQL & Supabase',
        'KPI Dashboards',
        'Automated Weekly Reports',
        'Analytics Tracking',
      ],
    },
  ];

  return (
    <section id="technologies" className="py-20 md:py-24 bg-[#EEF2F6] dark:bg-[#0F141C] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
            Capabilities
          </p>
          <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
            Tools and stack I work with
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
            Choosing boring, proven technology that is easy to maintain long after handoff.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((group) => (
            <div
              key={group.title}
              className="surface-card rounded-2xl p-6 md:p-7 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/70">
                  {group.icon}
                </span>
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-100">
                  {group.title}
                </h3>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                {group.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-2.5 py-1 rounded-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
