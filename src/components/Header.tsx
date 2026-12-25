import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { name: 'Work', href: '#portfolio' },
  { name: 'Services', href: '#solutions' },
  { name: 'Case Studies', href: '#case-studies' },
  { name: 'Process', href: '#process' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      if (y < 220) {
        setActiveSection('');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href));

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 220) {
          setActiveSection('');
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#121821]/95 backdrop-blur-md border-b border-slate-300/80 dark:border-slate-800 py-3.5 shadow-sm'
          : 'bg-[#EEF2F6]/90 dark:bg-[#0F141C]/90 backdrop-blur-sm border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none rounded-lg"
          aria-label="Reale Abil Home"
        >
          <span className="h-9 w-9 rounded-lg bg-slate-900 dark:bg-emerald-600 flex items-center justify-center font-display font-bold text-white text-sm tracking-tight group-hover:bg-emerald-700 dark:group-hover:bg-emerald-500 transition-colors">
            RA
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-[15px] text-slate-900 dark:text-slate-100">
              Reale Abil
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              raabil.com
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium px-3.5 py-2 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle className="w-10 h-10" />
          <a
            href="https://calendar.app.google/s8aw7EnS9FAKXbrj6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-slate-900 dark:bg-emerald-600 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F141C] focus-visible:outline-none"
          >
            Book a Call
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle className="w-10 h-10" />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white dark:bg-[#151B24] border-b border-slate-200 dark:border-slate-800 px-6 py-5 shadow-lg flex flex-col gap-1"
          role="region"
          aria-label="Mobile Navigation Menu"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-medium py-3 px-3 rounded-lg min-h-[44px] flex items-center transition-colors ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="https://calendar.app.google/s8aw7EnS9FAKXbrj6"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 bg-slate-900 dark:bg-emerald-600 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white font-medium py-3.5 rounded-lg transition-colors min-h-[44px]"
          >
            Book a Call
            <ArrowRight size={15} />
          </a>
        </div>
      )}
    </header>
  );
}
