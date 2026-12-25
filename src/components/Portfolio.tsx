import { useState, useEffect } from 'react';
import {
  PhoneCall,
  Database,
  Youtube,
  Search,
  MessageSquare,
  ArrowUpRight,
  CheckCircle2,
  X,
  Clock,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HeartPulse,
  Car,
  PlayCircle,
} from 'lucide-react';

type FilterKey = 'All' | 'Full-Stack & SaaS' | 'Voice & Chat AI' | 'CRM & Operations' | 'Content & Research';

interface Project {
  id: number;
  title: string;
  category: string;
  filterGroup: FilterKey;
  problem: string;
  solution: string;
  impact: string;
  timeSaved: string;
  technologies: string[];
  features: string[];
  icon: React.ReactNode;
  screenshots: string[];
  videoUrl?: string;
  price?: string;
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if (selectedProject) {
          setSelectedProject(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage, selectedProject]);

  const getYoutubeEmbedUrl = (url: string) => {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/);
    return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0` : url;
  };

  const projects: Project[] = [
    {
      id: 9,
      title: 'Car Rental Business Automation',
      category: 'Full-Stack SaaS & Automation',
      filterGroup: 'Full-Stack & SaaS',
      problem:
        'Traditional car rental businesses spend significant time manually managing customer inquiries, vehicle availability, bookings, rental agreements, payment collection, fleet tracking, maintenance reminders, and accounting updates — creating high administrative overhead and a poor customer experience.',
      solution:
        'Built a full-stack car rental automation suite combining a custom booking portal, admin dashboard, GoHighLevel CRM, AI receptionist, n8n orchestration, and Stripe payments. Every stage from lead to vehicle return is handled automatically with zero manual intervention.',
      impact:
        'Reduced admin workload by 80%, faster booking and onboarding, automated payment collection, and real-time business analytics.',
      timeSaved: '40+ hrs/week',
      technologies: [
        'GoHighLevel CRM',
        'n8n',
        'Stripe API',
        'QuickBooks API',
        'Google Reviews API',
        'Webhooks',
        'AI Chat Assistant',
        'Custom Admin Dashboard',
        'Booking Portal',
      ],
      features: [
        'Custom customer-facing booking portal with live vehicle availability',
        'Admin dashboard: fleet, bookings, contracts, damage reports, maintenance & accounting',
        'GoHighLevel CRM pipeline: Lead → Inquiry → Booked → Active Rental → Returned → Completed',
        'AI Receptionist for automated customer inquiries and booking confirmations',
        'Digital rental agreements with e-signature and automated dispatch',
        'Stripe payment processing with deposit management and invoice automation',
        'Google Review automation and QuickBooks accounting sync',
        'n8n workflow orchestration connecting all systems end-to-end',
      ],
      icon: <Car className="w-4 h-4 text-emerald-700" />,
      price:
        'Starting at $12,000 — includes custom booking portal, admin dashboard, GoHighLevel CRM, AI Receptionist, n8n orchestration, Stripe integration, digital contracts, damage reports, maintenance tracking, Google Review automation, accounting sync, reporting dashboard, and CRM pipelines. Monthly retainer from $500–$5,000/month depending on scope.',
      videoUrl: 'https://youtu.be/xFYuEyPg4gg',
      screenshots: [
        '/crba-infographic.jpg',
        '/crba-public-page.png',
        '/crba-admin-dashboard.png',
        '/crba-dashboard.png',
        '/crba-bookings.png',
        '/crba-fleet.png',
        '/crba-customers.png',
        '/crba-contracts.png',
        '/crba-damage-reports.png',
        '/crba-maintenance.png',
        '/crba-crm-pipeline.png',
        '/crba-accounting.png',
        '/crba-settings.png',
        '/crba-n8n-workflow.png',
        '/crba-ghl-new-booking.png',
        '/crba-ghl-return.png',
        '/crba-ghl-opportunities.png',
      ],
    },
    {
      id: 1,
      title: 'AI Voice Receptionist & Appointment System',
      category: 'Voice AI & Scheduling',
      filterGroup: 'Voice & Chat AI',
      problem:
        'Missed phone inquiries outside operational hours and manual front-desk scheduling backlogs resulted in lost bookings and administrative overhead.',
      solution:
        'Developed an automated AI voice receptionist using Vapi and ElevenLabs connected to an n8n core that checks real-time calendar availability and updates databases naturally.',
      impact: 'Saves up to 35 hours weekly by automating receptionist bookings and 24/7 call vetting.',
      timeSaved: '35 hrs/week',
      technologies: ['n8n', 'Vapi', 'OpenAI', 'ElevenLabs', 'Airtable', 'Google Calendar'],
      features: [
        'Human-like real-time voice call handling and query answering',
        'Verification of caller information and slot availability',
        'Direct scheduling, reschedules, and cancellations',
        'Airtable database synchronization and client SMS/Email confirmation flow',
      ],
      icon: <PhoneCall className="w-4 h-4 text-emerald-700" />,
      screenshots: [
        '/AI Voice Receptionist & Appointment Sheduling System/ChatGPT Image Jun 29, 2026, 03_14_52 PM.png',
        '/AI Voice Receptionist & Appointment Sheduling System/Screenshot 2026-06-29 135844.png',
        '/AI Voice Receptionist & Appointment Sheduling System/Screenshot 2026-06-29 135915.png',
        '/AI Voice Receptionist & Appointment Sheduling System/Screenshot 2026-06-29 135932.png',
        '/AI Voice Receptionist & Appointment Sheduling System/Screenshot 2026-06-29 140007.png',
        '/AI Voice Receptionist & Appointment Sheduling System/3JQ2PiQpra.png',
      ],
    },
    {
      id: 7,
      title: 'AI-Powered CRM & Service Operations Automation',
      category: 'CRM & Field Service Operations',
      filterGroup: 'CRM & Operations',
      problem:
        'HVAC businesses struggled with slow lead response times, manual technician dispatch, missed follow-ups, and disconnected sales and operations workflows that caused lost revenue.',
      solution:
        'Built an end-to-end n8n automation covering the entire HVAC customer journey — from AI-powered lead capture and qualification to technician dispatch, estimates, payments, follow-ups, and reporting.',
      impact: '90% faster response times, 40% increase in conversions, and 70% less manual work.',
      timeSaved: '40+ hrs/week',
      technologies: [
        'n8n',
        'OpenAI (GPT)',
        'HubSpot CRM',
        'Google Maps API',
        'Google Drive',
        'Google Calendar',
        'Gmail',
        'Slack',
        'Twilio',
        'Stripe',
        'Google Sheets',
        'QuickBooks',
      ],
      features: [
        'Multi-channel lead capture via Website, Facebook Ads, Google Ads, Live Chat & Phone',
        'AI lead qualification, scoring, and segmentation (Hot / Warm / Cold)',
        'Smart technician assignment based on ZIP code and availability',
        'AI-generated estimates, automated emails, SMS confirmations, and Slack alerts',
        'Invoice generation, Stripe payment processing, and appointment scheduling',
        'Intelligent follow-up sequences with personalized AI emails and SMS reminders',
        'Post-service documentation, automated review requests, and KPI dashboard reporting',
      ],
      icon: <Cpu className="w-4 h-4 text-emerald-700" />,
      screenshots: ['/hvac-infographic.jpg', '/hvac-workflow.png', '/hvac-summary.png'],
    },
    {
      id: 8,
      title: 'AI Multi-Hospital Scheduling & Patient Management',
      category: 'Healthcare Operations',
      filterGroup: 'Full-Stack & SaaS',
      problem:
        'Healthcare providers struggled with manual appointment booking, scheduling conflicts, disconnected patient records, and slow staff notifications — causing delays in patient care.',
      solution:
        'Built an end-to-end n8n automation covering the full patient journey: AI-powered appointment analysis, doctor assignment by specialty, calendar sync, billing, reports, and post-visit follow-ups.',
      impact: 'Faster scheduling, fewer conflicts, and reduced administrative overhead across clinics.',
      timeSaved: '40+ hrs/week',
      technologies: [
        'n8n',
        'OpenAI',
        'PostgreSQL',
        'Google Calendar',
        'Microsoft Outlook',
        'HubSpot',
        'Gmail',
        'Twilio',
        'WhatsApp Cloud API',
        'Google Docs',
        'Stripe',
        'QuickBooks',
      ],
      features: [
        'AI-powered appointment analysis, specialty routing, and urgency detection',
        'Multi-hospital and multi-clinic real-time doctor & room availability checks',
        'Automated patient record creation and HubSpot CRM contact management',
        'Email, SMS, and WhatsApp notifications for patients and medical staff',
        'Invoice generation, Stripe payment processing, and QuickBooks sync',
        'AI-generated medical follow-up messages and patient satisfaction surveys',
        'Google Sheets and Power BI dashboard updates for KPI tracking',
      ],
      icon: <HeartPulse className="w-4 h-4 text-emerald-700" />,
      screenshots: ['/hospital-infographic.png', '/hospital-workflow.png'],
    },
    {
      id: 5,
      title: 'Customer Support Chatbot Automation',
      category: 'AI Chatbots & CRM',
      filterGroup: 'Voice & Chat AI',
      problem:
        'Handling customer inquiries, product questions, and orders manually on Facebook Messenger delayed responses and led to missed leads after hours.',
      solution:
        'Built a Zapier-powered chatbot using OpenAI that qualifies leads, handles product questions, collects order details, and logs contacts directly to HubSpot CRM and Google Sheets.',
      impact: 'Instant 24/7 support responses, automatic lead qualification, and real-time CRM sync.',
      timeSaved: '25 hrs/week',
      technologies: ['Zapier', 'OpenAI (ChatGPT)', 'Facebook Messenger', 'Slack', 'Google Sheets', 'HubSpot'],
      features: [
        'AI decision engine routing conversations based on client intent',
        'Automated lead tracking & HubSpot CRM contact creation',
        'Slack alerts for human agent escalation when custom assistance is needed',
        'Google Sheets logging for direct conversational archiving',
      ],
      icon: <MessageSquare className="w-4 h-4 text-emerald-700" />,
      screenshots: ['/kawayan-chat-preview.jpg', '/kawayan-infographic.png', '/kawayan-zapier-flow.png'],
    },
    {
      id: 6,
      title: 'CRM & Pipeline Automation Management',
      category: 'CRM & Workflow Pipelines',
      filterGroup: 'CRM & Operations',
      problem:
        'Manual follow-ups, slow lead mapping, and scattered customer communication channels caused admin delays in assigning survey engineers to property sites.',
      solution:
        'Built a Zapier-powered CRM and pipeline management system using HubSpot. Leads from web forms, ads, and calls are validated, enriched, staged, and followed up automatically.',
      impact: '5x faster field deployment and 80% less manual back-office work.',
      timeSaved: '20 hrs/week',
      technologies: ['Zapier', 'HubSpot CRM', 'Google Sheets', 'Gmail', 'Slack', 'Calendly'],
      features: [
        'Multi-source lead capture from web forms, Facebook Ads, and phone calls',
        'Automated lead validation, enrichment, and HubSpot CRM contact creation',
        'AI-powered lead qualification and scoring with OpenAI (ChatGPT)',
        'Automated follow-up emails, task creation, and Slack team notifications',
        'Real-time Google Sheets reporting and weekly pipeline performance reports',
      ],
      icon: <Briefcase className="w-4 h-4 text-emerald-700" />,
      screenshots: ['/axis-zapier-flow.jpg', '/axis-crm-infographic.jpg', '/axis-banner.png'],
    },
    {
      id: 2,
      title: 'AI Job Scraper & Resume Optimizer',
      category: 'Data Scraping & AI Content',
      filterGroup: 'Content & Research',
      problem:
        'Manual search across scattered job boards and the repetitive task of tailoring resumes to specific descriptions consumed hours every day.',
      solution:
        'Engineered an n8n pipeline that scrapes job listings, parses key skills, uses OpenRouter AI to optimize resume content, and delivers ready-to-use drafts to Slack.',
      impact: 'Accelerated application velocity by 3x and automated daily tracking.',
      timeSaved: '15 hrs/week',
      technologies: ['n8n', 'OpenRouter', 'Google Docs API', 'Slack API', 'Webhooks'],
      features: [
        'Automated scraper for targeted job listing feeds',
        'AI parsing of job descriptions to extract required skills and keywords',
        'Dynamic resume content customization via OpenRouter',
        'Slack notification system delivering custom-tailored drafts and matching metrics',
      ],
      icon: <Search className="w-4 h-4 text-emerald-700" />,
      screenshots: [
        '/AI Job Scraper & Resume Optimizer/ChatGPT Image Jun 29, 2026, 02_35_09 PM.png',
        '/AI Job Scraper & Resume Optimizer/Screenshot 2026-06-19 180931.png',
        '/AI Job Scraper & Resume Optimizer/Screenshot 2026-06-19 181252.png',
        '/AI Job Scraper & Resume Optimizer/Screenshot 2026-06-19 181411.png',
      ],
    },
    {
      id: 3,
      title: 'AI Research Assistant & Newsletter System',
      category: 'AI Agents & Newsletters',
      filterGroup: 'Content & Research',
      problem:
        'Aggregating news, weather forecasts, Wikipedia knowledge, and trends for daily reports took valuable manual compilation and formatting effort.',
      solution:
        'Built a scheduled n8n workflow leveraging a Google Gemini AI Agent with active web search tools to compile briefs, format them cleanly, and send them via Gmail.',
      impact: 'Reduced newsletter compilation effort by 95%, saving over 22 hours per month.',
      timeSaved: '5 hrs/week',
      technologies: ['n8n', 'Google Gemini', 'SerpAPI', 'OpenWeatherMap', 'Gmail API', 'Google Sheets'],
      features: [
        'Scheduled morning triggers prompting Gemini AI Agents',
        'Live web searches via Wikipedia and Google Search APIs',
        'Automated HTML newsletter construction and content review',
        'Google Sheets archiving of daily records and generated updates',
      ],
      icon: <Database className="w-4 h-4 text-emerald-700" />,
      screenshots: [
        '/AI-Powered Daily Research & Newsletter Automation/ChatGPT Image Jun 29, 2026, 02_38_27 PM.png',
        '/AI-Powered Daily Research & Newsletter Automation/Screenshot 2026-06-13 230953.png',
        '/AI-Powered Daily Research & Newsletter Automation/Screenshot 2026-06-19 182106.png',
        '/AI-Powered Daily Research & Newsletter Automation/Screenshot 2026-06-19 182201.png',
      ],
    },
    {
      id: 4,
      title: 'AI YouTube Shorts Generation System',
      category: 'Content Operations & Media',
      filterGroup: 'Content & Research',
      problem:
        'Scaling short-form media assets required full-time editors, scriptwriting, voice narrators, and manual rendering and scheduling.',
      solution:
        'Created an automated n8n media pipeline that drafts trending scripts with Gemini, converts audio voiceovers, assembles media panels, and schedules uploads to YouTube.',
      impact: 'Publishes 3 short-form videos daily with minimal manual intervention.',
      timeSaved: '28 hrs/week',
      technologies: ['n8n', 'Google Gemini', 'Vertex AI', 'OAuth2', 'YouTube Data API'],
      features: [
        'Script generation based on social trend indicators',
        'Automated voice synthesizing and visual asset collection',
        'Auto-generation of descriptions and SEO tags',
        'Direct scheduling and publishing via YouTube Data API',
      ],
      icon: <Youtube className="w-4 h-4 text-emerald-700" />,
      screenshots: [
        '/AI-Powered YouTube Shorts Generation & Publishing System/ChatGPT Image Jun 29, 2026, 02_42_33 PM.png',
        '/AI-Powered YouTube Shorts Generation & Publishing System/yt.png',
        '/AI-Powered YouTube Shorts Generation & Publishing System/yt2.png',
        '/AI-Powered YouTube Shorts Generation & Publishing System/n8n.png',
      ],
    },
  ];

  const filters: FilterKey[] = [
    'All',
    'Full-Stack & SaaS',
    'Voice & Chat AI',
    'CRM & Operations',
    'Content & Research',
  ];

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  const handleOpenProject = (proj: Project) => {
    setSelectedProject(proj);
    setCurrentSlide(0);
  };

  const handlePrevSlide = () => {
    if (!selectedProject) return;
    const totalSlides = selectedProject.videoUrl
      ? selectedProject.screenshots.length + 1
      : selectedProject.screenshots.length;
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    if (!selectedProject) return;
    const totalSlides = selectedProject.videoUrl
      ? selectedProject.screenshots.length + 1
      : selectedProject.screenshots.length;
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <section id="portfolio" className="py-20 md:py-24 bg-[#EEF2F6] dark:bg-[#0F141C]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
              Selected work
            </p>
            <h2 className="font-display font-bold text-slate-900 dark:text-slate-100">
              Systems built for real businesses
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
              Click any project to inspect the problem, solution, screenshots, and video walkthrough.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-sm font-medium px-4 py-2 rounded-lg border transition-colors ${
                  isActive
                    ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                    : 'bg-white dark:bg-[#1A222E] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => handleOpenProject(project)}
              className="surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col cursor-pointer group"
            >
              {/* Crisp Bright Screenshot */}
              <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-[#121821] border-b border-slate-200 dark:border-slate-700/70 relative overflow-hidden">
                <img
                  src={encodeURI(project.screenshots[0])}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
                {project.videoUrl && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white/95 dark:bg-[#1A222E]/95 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-600 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
                    <PlayCircle size={13} className="text-emerald-600 dark:text-emerald-400" />
                    Video demo
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-7 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/70 px-2.5 py-0.5 rounded-full">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Clock size={13} />
                    {project.timeSaved} saved
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors mb-2.5">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-5">
                  {project.solution}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs text-slate-500 dark:text-slate-400 px-1.5 py-1">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 whitespace-nowrap transition-colors">
                    View
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#1A222E] border border-slate-200 dark:border-slate-700 w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            {/* Header */}
            <div className="px-6 py-5 md:px-8 border-b border-slate-200 dark:border-slate-700 flex items-start justify-between gap-4 bg-white dark:bg-[#1A222E]">
              <div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  {selectedProject.category}
                </p>
                <h3
                  id="modal-project-title"
                  className="text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-slate-100"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scroll Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-7 flex-grow">
              {/* Carousel */}
              <div className="relative bg-slate-100 dark:bg-[#0F141C] rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                {(() => {
                  const hasVideo = !!selectedProject.videoUrl;
                  const isVideoSlide = hasVideo && currentSlide === 0;
                  const screenshotIndex = hasVideo ? currentSlide - 1 : currentSlide;
                  const totalSlides = hasVideo
                    ? selectedProject.screenshots.length + 1
                    : selectedProject.screenshots.length;

                  if (isVideoSlide && selectedProject.videoUrl) {
                    return (
                      <div className="aspect-video w-full relative bg-black">
                        <iframe
                          src={getYoutubeEmbedUrl(selectedProject.videoUrl)}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title="Project Demo Video"
                        />
                        <span className="absolute bottom-3 right-3 bg-white/95 dark:bg-[#1A222E]/95 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-600 px-2.5 py-1 rounded-md text-xs font-medium shadow-sm">
                          {currentSlide + 1} / {totalSlides} · Video
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div
                      onClick={() => setLightboxImage(selectedProject.screenshots[screenshotIndex])}
                      className="h-72 sm:h-96 w-full relative flex items-center justify-center cursor-zoom-in p-2"
                    >
                      <img
                        src={encodeURI(selectedProject.screenshots[screenshotIndex])}
                        alt={`${selectedProject.title} screenshot ${screenshotIndex + 1}`}
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                      <span className="absolute bottom-3 right-3 bg-white/95 dark:bg-[#1A222E]/95 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 px-2.5 py-1 rounded-md text-xs font-medium shadow-sm">
                        {currentSlide + 1} / {totalSlides}
                      </span>
                    </div>
                  );
                })()}

                {(selectedProject.videoUrl
                  ? selectedProject.screenshots.length + 1
                  : selectedProject.screenshots.length) > 1 && (
                  <>
                    <button
                      onClick={handlePrevSlide}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/95 dark:bg-[#1A222E]/95 hover:bg-white dark:hover:bg-[#232D3D] border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 shadow-md transition-all"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={handleNextSlide}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/95 dark:bg-[#1A222E]/95 hover:bg-white dark:hover:bg-[#232D3D] border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 shadow-md transition-all"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Impact Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-[#151B24] border border-slate-200 dark:border-slate-700 p-4 rounded-xl">
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Business impact</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1 block">
                    {selectedProject.impact}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block">Time saved</span>
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mt-1 block">
                    {selectedProject.timeSaved}
                  </span>
                </div>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">The problem</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">What was built</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Key features</h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 text-sm">
                      <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Tools & stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Optional Pricing */}
              {selectedProject.price && (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 rounded-xl p-5">
                  <h4 className="text-sm font-semibold text-emerald-900 dark:text-emerald-300 mb-1">
                    Typical engagement scope
                  </h4>
                  <p className="text-emerald-900/80 dark:text-emerald-100/80 text-sm leading-relaxed">
                    {selectedProject.price}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 md:px-8 bg-slate-50 dark:bg-[#151B24] border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 flex-wrap">
              <span className="text-sm text-slate-600 dark:text-slate-300">Want something similar for your business?</span>
              <a
                href="https://calendar.app.google/s8aw7EnS9FAKXbrj6"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
              >
                Book a Strategy Call
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[100] bg-slate-950/90 flex flex-col items-center justify-center p-4 cursor-zoom-out"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white dark:bg-[#1A222E] text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-lg"
            aria-label="Close image preview"
          >
            <X size={20} />
          </button>
          <img
            src={encodeURI(lightboxImage)}
            alt="Expanded project preview"
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl bg-white"
          />
          <p className="text-white/75 text-xs mt-3">Click anywhere or press Esc to close</p>
        </div>
      )}
    </section>
  );
}
