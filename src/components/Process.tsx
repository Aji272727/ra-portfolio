export default function Process() {
  const steps = [
    {
      step: '01',
      title: 'Discovery & audit',
      description:
        'We walk through your current workflows, spot the highest-ROI bottlenecks, and agree on a clear scope and timeline.',
    },
    {
      step: '02',
      title: 'Blueprint',
      description:
        'I map out the exact data flow, triggers, integrations, and user screens before writing production code.',
    },
    {
      step: '03',
      title: 'Build',
      description:
        'Weekly progress demos as I assemble the app, n8n/Zapier pipelines, CRM setup, and AI assistants.',
    },
    {
      step: '04',
      title: 'Testing & QA',
      description:
        'Edge cases, error retries, webhook security, and permissions are tested with real-world scenarios.',
    },
    {
      step: '05',
      title: 'Launch & handoff',
      description:
        'Everything goes live on your accounts with clear documentation and short video walkthroughs for your team.',
    },
    {
      step: '06',
      title: 'Ongoing support',
      description:
        'Optional monthly retainer for monitoring, tweaks as your business grows, and API updates.',
    },
  ];

  return (
    <section id="process" className="py-20 md:py-24 bg-[#E3E8EF] dark:bg-[#151B24] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
            How we work
          </p>
          <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
            Simple, transparent delivery from idea to launch
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
            No mystery black box. You see progress every week and own everything we build.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {steps.map((item) => (
            <div key={item.step} className="border-t-2 border-slate-400/50 dark:border-slate-700 pt-5 hover:border-emerald-600 dark:hover:border-emerald-500 transition-colors">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tracking-wider">
                Step {item.step}
              </span>
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-100 mt-2 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
