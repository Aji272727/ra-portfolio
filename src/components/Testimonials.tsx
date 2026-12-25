import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'Ledevina A.',
      role: 'Owner',
      company: 'Kawayan Cocoa',
      text: 'RA built a fully automated Facebook Messenger solution that manages customer inquiries, qualifies leads, and accepts orders without manual intervention. It has significantly improved our response time while allowing us to serve customers 24/7.',
      avatar: '/kawayan-cocoa-logo.jpg',
    },
    {
      name: 'C. Daarol',
      role: 'Owner',
      company: 'Salt and Snow Bistro',
      text: 'RA built our Online Automated Ordering System and it completely changed the way we handle bistro orders. Customers can order easily, and it sends the details straight to the staff. No more ordering mistakes.',
      avatar: '/salt-snow-logo.jpg',
    },
    {
      name: 'Victor G.',
      role: 'CEO',
      company: 'Pure Air Repair and Maintenance',
      text: 'The automation RA built for our HVAC business completely changed how we operate. Leads come in from multiple channels and are instantly qualified, scored, and dispatched to the right technician — without anyone manually lifting a finger. Our response times dropped dramatically, follow-ups run on their own, and the whole sales-to-service pipeline just flows. It is like having a full operations team working 24/7.',
      avatar: '/pureair-logo.jpg',
    },
    {
      name: 'Ric',
      role: 'COO',
      company: 'Axis Land Solutions',
      text: 'Working with RA transformed how we handle incoming inquiries. Every lead is automatically captured, organized, and assigned to the appropriate field engineer almost instantly. The system has improved operational efficiency and eliminated a large portion of our manual back-office tasks.',
      avatar: '/axis-logo.jpg',
    },
    {
      name: 'Rivin F.',
      role: 'Owner',
      company: 'Tim Construction and Equipments',
      text: 'We wanted to simplify our internal processes without changing how our team worked, and RA delivered exactly that. Our automation now handles repetitive tasks in the background, allowing us to focus on serving our customers instead of managing spreadsheets and manual updates. The entire implementation was smooth, professional, and exceeded our expectations.',
      avatar: 'RF',
    },
  ];

  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-20 md:py-24 bg-[#EEF2F6] dark:bg-[#0F141C] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
            Client feedback
          </p>
          <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
            What business owners say
          </h2>
        </div>

        <div className="surface-card rounded-2xl p-8 md:p-12 relative">
          <Quote className="w-8 h-8 text-emerald-100 dark:text-emerald-900/70 mb-4" aria-hidden="true" />

          <blockquote className="text-slate-700 dark:text-slate-200 text-base md:text-lg leading-relaxed mb-8 min-h-[120px]">
            “{t.text}”
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-slate-100 dark:border-slate-700/70">
            <div className="flex items-center gap-3.5">
              {t.avatar.startsWith('/') ? (
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-600 bg-white flex-shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-semibold text-sm flex items-center justify-center flex-shrink-0">
                  {t.avatar}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{t.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151B24] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151B24] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 rounded-full transition-all duration-200 ${
                idx === current
                  ? 'w-6 bg-emerald-600 dark:bg-emerald-500'
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-500'
              }`}
              aria-label={`Show testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
