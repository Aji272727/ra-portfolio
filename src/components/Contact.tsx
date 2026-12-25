import { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  Calendar,
  Phone,
  MapPin,
  Check,
  Copy,
} from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const email = 'raabiltechva@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const socialLinks = [
    { name: 'Email', value: email, href: `mailto:${email}`, icon: <Mail size={16} /> },
    { name: 'Phone / WhatsApp', value: '+63 909 2859 510', href: 'tel:+639092859510', icon: <Phone size={16} /> },
    { name: 'Location', value: 'Cebu City, Philippines', href: 'https://maps.google.com/?q=Cebu+City', icon: <MapPin size={16} /> },
    { name: 'LinkedIn', value: 'Reale Abil', href: 'https://www.linkedin.com/in/reale-abil-5924783a5/', icon: <Linkedin size={16} /> },
    { name: 'GitHub', value: 'github.com/Aji272727', href: 'https://github.com/Aji272727', icon: <Github size={16} /> },
    { name: 'Upwork', value: 'Reale Abil', href: 'https://www.upwork.com/freelancers/~0126bcb44ce0f7bee9', icon: <ExternalLink size={16} /> },
  ];

  return (
    <section id="contact" className="py-20 md:py-24 bg-[#EEF2F6] dark:bg-[#0F141C] border-t border-slate-300/70 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Contact details */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
                Contact
              </p>
              <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
                Let’s talk about what you’re building
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mt-3">
                Have a repetitive workflow you want off your plate, or a SaaS product you’re ready to build? Reach out directly or grab a time on my calendar.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white dark:bg-[#1A222E] border border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-500 hover:shadow-sm rounded-xl px-4 py-3.5 flex items-center gap-3 transition-all"
                >
                  <span className="p-2 rounded-lg bg-slate-50 dark:bg-[#151B24] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex-shrink-0">
                    {link.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">{link.name}</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate block">
                      {link.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Clean Booking Card */}
          <div className="lg:col-span-6">
            <div className="surface-card rounded-2xl p-8 md:p-10">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 px-3 py-1 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                Free 20–30 minute strategy call
              </div>

              <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 dark:text-slate-100 mb-3">
                Ready to simplify your operations?
              </h3>

              <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed mb-8">
                We’ll look at your current process, identify quick wins worth automating first, and give you an honest estimate of timeline and cost. No hard sell.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://calendar.app.google/s8aw7EnS9FAKXbrj6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors flex-1"
                >
                  <Calendar size={16} />
                  Book a Strategy Call
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-[#151B24] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 font-semibold text-sm px-5 py-3.5 rounded-lg transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={16} className="text-emerald-600 dark:text-emerald-400" />
                      Copied email
                    </>
                  ) : (
                    <>
                      <Copy size={16} className="text-slate-500 dark:text-slate-400" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
