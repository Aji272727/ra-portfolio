export default function Stats() {
  const stats = [
    { value: '120+', label: 'Automations built' },
    { value: '25+', label: 'Platforms integrated' },
    { value: '2,500+', label: 'Client hours saved' },
    { value: '45+', label: 'Active workflows' },
  ];

  return (
    <section className="py-12 border-y border-slate-300/70 dark:border-slate-800 bg-white dark:bg-[#151B24]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-left sm:text-center">
              <p className="font-display font-bold text-3xl md:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
