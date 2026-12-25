import { CheckCircle2, Clock, ArrowDown } from 'lucide-react';

interface CaseStudyItem {
  id: number;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  timeSaved: string;
  results: string[];
  tools: string[];
  steps: { label: string; detail: string }[];
}

export default function CaseStudies() {
  const cases: CaseStudyItem[] = [
    {
      id: 1,
      title: 'Lead ingestion & automated CRM agent for real estate',
      client: 'Vanguard Realty Group',
      challenge:
        'Agents were losing up to 30% of incoming leads because of a 4-hour delay in manually entering Facebook form submissions into GoHighLevel.',
      solution:
        'Built an n8n workflow that captures leads via webhook, uses Google Gemini to enrich and score intent, creates the deal in GoHighLevel, and alerts the right agent in Slack with a click-to-call link.',
      timeSaved: '24 hrs / week',
      results: [
        'Average response time dropped from 4 hours to 45 seconds.',
        'Lead-to-booking conversion rate rose 22% in the first 30 days.',
        'Eliminated manual copy-pasting for 12 sales agents.',
      ],
      tools: ['n8n', 'GoHighLevel CRM', 'Google Gemini', 'Slack'],
      steps: [
        { label: 'Lead arrives', detail: 'Facebook Lead Ad triggers webhook' },
        { label: 'AI qualifies', detail: 'Gemini scores intent & property fit' },
        { label: 'CRM updated', detail: 'Deal created inside GoHighLevel' },
        { label: 'Agent alerted', detail: 'Slack message sent with quick-call link' },
      ],
    },
    {
      id: 2,
      title: 'After-hours AI voice receptionist for a dental clinic',
      client: 'Davao Dental & Aesthetic Clinic',
      challenge:
        'The clinic missed after-hours bookings and emergency inquiries, while front-desk staff spent half their day answering repetitive phone questions.',
      solution:
        'Deployed a natural voice assistant with Vapi and ElevenLabs, loaded with clinic-specific services and pricing, connected to Google Calendar and Supabase through n8n.',
      timeSaved: '35 hrs / week',
      results: [
        'Handled 100% of peak and after-hours calls with zero hold time.',
        'Booked 85 monthly check-ups automatically.',
        'Reduced routine front-desk call workload by 45%.',
      ],
      tools: ['Vapi', 'OpenAI', 'ElevenLabs', 'n8n', 'Supabase', 'Google Calendar'],
      steps: [
        { label: 'Incoming call', detail: 'Patient calls during or after hours' },
        { label: 'Voice assistant', detail: 'Vapi & ElevenLabs answer naturally' },
        { label: 'Availability check', detail: 'n8n queries calendar slots in real time' },
        { label: 'Confirmed booking', detail: 'Appointment saved to Calendar & Supabase' },
      ],
    },
  ];

  return (
    <section id="case-studies" className="py-20 md:py-24 bg-[#EEF2F6] dark:bg-[#0F141C] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
            Case studies
          </p>
          <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
            How the systems perform in practice
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
            A closer look at the bottleneck, the workflow architecture, and the measurable outcomes after launch.
          </p>
        </div>

        <div className="space-y-12">
          {cases.map((cs) => (
            <div
              key={cs.id}
              className="surface-card rounded-2xl p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Left: Narrative */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                    {cs.client}
                  </p>
                  <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-slate-100">
                    {cs.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5">Challenge</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cs.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1.5">Solution</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cs.solution}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70">
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Results</h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 px-3 py-1 rounded-full">
                      <Clock size={13} />
                      {cs.timeSaved} saved
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {cs.results.map((res, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cs.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-md"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Clean Flow Diagram */}
              <div className="lg:col-span-5 bg-slate-50 dark:bg-[#151B24] border border-slate-200 dark:border-slate-700 rounded-xl p-6">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-5">
                  How it flows
                </p>
                <div className="space-y-3">
                  {cs.steps.map((step, idx) => (
                    <div key={step.label}>
                      <div className="bg-white dark:bg-[#1A222E] border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-semibold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{step.label}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{step.detail}</p>
                        </div>
                      </div>
                      {idx < cs.steps.length - 1 && (
                        <div className="flex justify-center py-1 text-slate-400 dark:text-slate-500">
                          <ArrowDown size={14} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
