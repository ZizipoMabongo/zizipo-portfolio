import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  X,
  Mail,
  Github,
  Linkedin,
  Award,
  Calendar,
  Building2,
  GraduationCap,
  Target,
  Eye,
  Sparkles,
  Brain,
  Shield,
  BarChart3,
  Workflow,
  Cpu,
  MessageSquare,
  CheckCircle,
  Send,
  FileText,
  Download,
  Search,
  XCircle,
  Filter,
  ArrowRight,
  ChevronDown,
  Phone,
  MapPin,
  Car,
} from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const PROVIDERS = [
  'All',
  'Google',
  'Google Cloud',
  'IBM',
  'DeepLearning.AI',
  'Coursera',
  'Arizona State University',
  'Intel',
];

interface Certification {
  name: string;
  issuer: string;
  date: string;
  id: string;
  file: string;
}

const CERTIFICATIONS: Certification[] = [
  {
    name: 'Google AI Essentials',
    issuer: 'Google',
    date: '2026',
    id: 'GOOGLE-AI-2026',
    file: '/certificates/Google_AI_essentials.pdf',
  },
  {
    name: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    date: '2026',
    id: 'GC-GENAI-2026',
    file: '/certificates/introduction_to_generative_AI.pdf',
  },
  {
    name: 'Generative AI with Large Language Models',
    issuer: 'DeepLearning.AI',
    date: '2026',
    id: 'DLAI-LLM-2026',
    file: "/certificates/generative_AI_with_llm's.pdf",
  },
  {
    name: 'AI For Everyone',
    issuer: 'Coursera',
    date: '2026',
    id: 'COURSERA-AIE-2026',
    file: '/certificates/AI_for_everyone.pdf',
  },
  {
    name: 'AI Foundations with ChatGPT',
    issuer: 'Coursera',
    date: '2026',
    id: 'COURSERA-CHATGPT-2026',
    file: '/certificates/AI_foundations_with_chatgpt.pdf',
  },
  {
    name: 'Discover the Art of Prompting',
    issuer: 'Google',
    date: '2026',
    id: 'GOOGLE-PROMPT-2026',
    file: '/certificates/Discover_the_art_of_prompting.pdf',
  },
  {
    name: 'Advanced Learning Algorithms',
    issuer: 'Coursera',
    date: '2026',
    id: 'COURSERA-ALGO-2026',
    file: '/certificates/Advanced_learning_algorythms.pdf',
  },
  {
    name: 'Supervised Machine Learning',
    issuer: 'Coursera',
    date: '2026',
    id: 'COURSERA-SML-2026',
    file: '/certificates/Supervised_Machine_learning.pdf',
  },
  {
    name: 'Unsupervised Learning',
    issuer: 'Coursera',
    date: '2026',
    id: 'COURSERA-UL-2026',
    file: '/certificates/Unsupervised_learning.pdf',
  },
  {
    name: 'Introduction to Responsible AI',
    issuer: 'Google Cloud',
    date: '2026',
    id: 'GC-RESP-2026',
    file: '/certificates/Introduction_to_responsible_AI.pdf',
  },
  {
    name: 'Python for Data Science and AI',
    issuer: 'IBM',
    date: '2026',
    id: 'IBM-PYDS-2026',
    file: '/certificates/Python_for_data_science_and_AI.pdf',
  },
  {
    name: 'Maximize Productivity with AI Tools',
    issuer: 'Google',
    date: '2026',
    id: 'GOOGLE-PROD-2026',
    file: '/certificates/Maximize_productivity_with_AI_tools.pdf',
  },
  {
    name: 'Trustworthy AI',
    issuer: 'Intel',
    date: '2026',
    id: 'INTEL-TRUST-2026',
    file: '/certificates/Trustworthy_AI.pdf',
  },
  {
    name: 'Stay Ahead of the AI Curve',
    issuer: 'Google',
    date: '2026',
    id: 'GOOGLE-CURVE-2026',
    file: '/certificates/Stay_ahead_of_the_AI_curve.pdf',
  },
  {
    name: 'Use AI Responsibly',
    issuer: 'Google',
    date: '2026',
    id: 'GOOGLE-RESP-2026',
    file: '/certificates/Use_AI_responsibily.pdf',
  },
  {
    name: 'Introduction to AI',
    issuer: 'IBM',
    date: '2026',
    id: 'IBM-INTRO-2026',
    file: '/certificates/Introduction_to_AI.pdf',
  },
];

const EXPERIENCES = [
  {
    title: 'Full Stack Software Developer Intern',
    company: 'CAPACITI',
    period: 'April 2026 – Present',
    description:
      'Participated in an intensive software development programme focused on modern web technologies, full-stack application development, software engineering principles, cloud computing, and collaborative project delivery. Developed practical experience by designing and building responsive web applications, integrating RESTful APIs, working with databases, and applying industry best practices throughout the software development lifecycle.',
    current: true,
  },
  {
    title: 'HR / Admin Clerk',
    company: 'Outsource',
    period: 'August 2025 – December 2025',
    description:
      'Supporting HR operations, payroll administration, reporting, compliance, onboarding, and employee scheduling.',
    current: false,
  },
  {
    title: 'Customer Service Representative',
    company: 'Capita SA',
    period: 'February 2023 – August 2023',
    description:
      'Delivered high-quality customer support, issue resolution, data verification, and escalation management.',
    current: false,
  },
  {
    title: 'Digital Communication Clerk',
    company: 'DMC Debt Management',
    period: '2019 – 2022',
    description:
      'Managed customer communications, reporting, account updates, and consultant support.',
    current: false,
  },
  {
    title: 'Verification Clerk',
    company: 'PwC',
    period: '2018 – 2019',
    description:
      'Performed data verification, reporting, quality assurance, and process improvement activities.',
    current: false,
  },
];

const PROJECTS = [
  {
    title: 'AuraSeas',
    description:
      'An AI-powered business operations platform designed to streamline enterprise workflows through intelligent request classification, automated responses, analytics, compliance assessment, and workflow automation.',
    features: [
      'Python',
      'AI & Machine Learning',
      'Request Classification',
      'Business Analytics',
      'Compliance',
      'Workflow Automation',
    ],
    role: 'AI Team Contributor',
    icon: Brain,
    index: '01',
    url: 'https://aurasupport1.lovable.app',
  },
  {
    title: 'Wanderly',
    description:
      'A full-stack travel discovery and trip-planning platform that allows users to discover destinations, search and filter locations, save favourites, securely authenticate, and create and manage personalised trips.',
    features: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'REST APIs',
    ],
    role: 'Full Stack Software Developer',
    icon: MapPin,
    index: '02',
    url: 'https://wanderly-client.onrender.com/',
  },
  {
    title: 'Siyanceda Attorneys',
    description:
      'A full-stack legal case management system built for a South African law firm. The platform enables attorneys to manage client profiles, track case progress, manage documents, and collaborate through role-specific dashboards and secure authentication.',
    features: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Role-Based Authentication',
    ],
    role: 'Full Stack Developer',
    icon: Building2,
    index: '03',
    url: 'https://siyanceda-justice-flow.lovable.app',
  },
  {
    title: 'Fashion Presence Africa Marketplace',
    description:
      'A digital marketplace connecting South African fashion designers with businesses seeking original fashion concepts and design rights. The platform supports designer portfolios, design management, licensing, purchasing, and dedicated user dashboards.',
    features: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Stripe / PayFast',
      'Authentication',
    ],
    role: 'Web Developer',
    icon: Sparkles,
    index: '04',
    url: 'https://fashion-presence-afr-xe7l.bolt.host',
  },
  {
    title: 'RideConnect',
    description:
      'A full-stack ride booking application that enables users to select pickup and destination locations through an interactive map, calculate routes and fares, and manage ride bookings through a Node.js and Express backend connected to MongoDB.',
    features: [
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'Leaflet.js',
      'OpenStreetMap',
      'REST APIs',
      'Responsive Design',
    ],
    role: 'Full Stack Software Developer',
    icon: Car,
    index: '05',
    url: 'https://ride-booking-app-h4d0.onrender.com/',
  },
  {
    title: 'AI Emotion Detector',
    description:
      'An AI-powered emotion detection application that analyses text using natural language processing and identifies emotions expressed by users. The project includes a Flask backend, error handling, testing, and integration with Watson NLP services.',
    features: [
      'Python',
      'Flask',
      'Watson NLP',
      'Natural Language Processing',
      'Unit Testing',
      'Error Handling',
    ],
    role: 'AI & Python Developer',
    icon: Brain,
    index: '06',
    url: 'https://github.com/ZizipoMabongo/oaqjp-final-project-emb-ai',
  },
  {
    title: 'Express Book Reviews API',
    description:
      'A backend REST API for managing books and customer reviews. The application includes user registration and authentication, session management, review creation and updates, and protected API endpoints.',
    features: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Authentication',
      'Sessions',
      'CRUD Operations',
    ],
    role: 'Backend Developer',
    icon: Workflow,
    index: '07',
    url: 'https://github.com/ZizipoMabongo/expressBookReviews',
  },
  {
    title: 'e-Plant Shopping',
    description:
      'A React-based e-commerce application demonstrating product browsing, category-based shopping, cart management, and global application state using Redux.',
    features: [
      'React',
      'JavaScript',
      'Redux',
      'Vite',
      'E-Commerce',
      'State Management',
    ],
    role: 'Frontend Developer',
    icon: BarChart3,
    index: '08',
    url: 'https://github.com/ZizipoMabongo/e-plantShopping',
  },
];

const TECHNICAL_SKILLS = [
      { name: 'Artificial Intelligence', icon: Brain },
  { name: 'Machine Learning', icon: Cpu },
  { name: 'Generative AI', icon: Sparkles },
  { name: 'Prompt Engineering', icon: MessageSquare },

  { name: 'Python', icon: Cpu },
  { name: 'JavaScript (ES6)', icon: Cpu },
  { name: 'HTML5', icon: Cpu },
  { name: 'CSS3', icon: Cpu },
  { name: 'SQL', icon: BarChart3 },

  { name: 'Node.js', icon: Workflow },
  { name: 'Express.js', icon: Workflow },
  { name: 'MongoDB', icon: BarChart3 },
  { name: 'REST APIs', icon: Workflow },

  { name: 'Cloud Computing', icon: Sparkles },
  { name: 'Cloud Security', icon: Shield },
  { name: 'Networking', icon: Shield },
  { name: 'Cybersecurity', icon: Shield },

  { name: 'Software Architecture', icon: Brain },
  { name: 'Software Design', icon: Brain },
  { name: 'Object-Oriented Programming', icon: Brain },
  { name: 'Data Structures', icon: Brain },
  { name: 'Git', icon: Workflow },
  { name: 'GitHub', icon: Workflow },
  { name: 'Agile Methodology', icon: Workflow },
  { name: 'SDLC', icon: Workflow },
  { name: 'System Testing', icon: Shield },
  { name: 'Technical Documentation', icon: MessageSquare },

  { name: 'Business Automation', icon: Workflow },
  { name: 'Data Analytics', icon: BarChart3 },
];

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function AnimateIn({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'fade';
}) {
  const { ref, visible } = useScrollAnimation();

  const anim =
    direction === 'up' ? 'animate-fade-up'
    : direction === 'left' ? 'animate-slide-right'
    : direction === 'right' ? 'animate-slide-left'
    : 'animate-fade-in';

  return (
    <div
      ref={ref}
      className={`${className} ${visible ? anim : 'opacity-0'}`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      {children}
    </div>
  );
}

function CertificateModal({
  certification,
  onClose,
}: {
  certification: Certification;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-ink-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-cream-50 border border-cream-300 p-10 max-w-lg w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="section-label mb-2">Credential</p>
            <h3 className="font-serif text-2xl font-light text-ink-900 leading-snug max-w-xs">
              {certification.name}
            </h3>
          </div>
          <button onClick={onClose} className="text-taupe-400 hover:text-ink-900 transition-colors mt-1">
            <X size={22} />
          </button>
        </div>

        <div className="h-px bg-cream-300 mb-8" />

        <div className="space-y-4 mb-10">
          <div className="flex justify-between">
            <span className="text-sm text-taupe-500 font-sans">Issuing Organization</span>
            <span className="text-sm font-medium text-ink-900">{certification.issuer}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-taupe-500 font-sans">Issue Date</span>
            <span className="text-sm font-medium text-ink-900">{certification.date}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-taupe-500 font-sans">Credential ID</span>
            <span className="text-xs font-mono text-ink-700 bg-cream-200 px-2 py-1">{certification.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-taupe-500 font-sans">Status</span>
            <span className="text-sm flex items-center gap-1.5 text-gold-700">
              <CheckCircle size={14} />
              Verified
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <a
            href={certification.file}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 justify-center text-xs py-3"
          >
            <Eye size={15} />
            View
          </a>
          <a
            href={certification.file}
            download
            className="btn-primary flex-1 justify-center text-xs py-3"
          >
            <Download size={15} />
            Download
          </a>
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (resumeRef.current && !resumeRef.current.contains(e.target as Node)) {
        setResumeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const resumeLinkCls = 'flex items-center gap-1.5 text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold-700 border-b border-gold-500 pb-px hover:text-gold-900 transition-colors flex-shrink-0';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream-50/97 backdrop-blur-md border-b border-cream-300'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-6 md:px-8">
        {/* Single row on md+: logo · links · resume */}
        <div className="hidden md:flex items-center justify-between py-5">
          <a href="#" className="font-serif text-2xl font-medium text-ink-900 tracking-tight flex-shrink-0">
            ZM
          </a>

          <div className="flex items-center gap-7 lg:gap-10">
            {NAV_LINKS.map((link) => (
              <a key={link.name} href={link.href} className="nav-link whitespace-nowrap">
                {link.name}
              </a>
            ))}
          </div>

          {/* Resume dropdown */}
          <div className="relative flex-shrink-0" ref={resumeRef}>
            <button
              onClick={() => setResumeOpen(!resumeOpen)}
              className={`${resumeLinkCls} gap-1`}
            >
              <FileText size={13} />
              Resume
              <ChevronDown size={11} className={`transition-transform duration-200 ${resumeOpen ? 'rotate-180' : ''}`} />
            </button>
            {resumeOpen && (
              <div className="absolute right-0 top-full mt-3 w-44 bg-cream-50 border border-cream-300 shadow-[0_4px_20px_rgba(140,110,60,0.12)] py-1 z-50">
                <a
                  href="/documents/Zizipo_Mabongo_CV_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setResumeOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-sans font-medium tracking-[0.15em] uppercase text-taupe-700 hover:bg-cream-100 hover:text-ink-900 transition-colors"
                >
                  <Eye size={13} className="text-gold-600" />
                  View CV
                </a>
                <a
                  href="/documents/Zizipo_Mabongo_CV_2026.pdf"
                  download
                  onClick={() => setResumeOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-sans font-medium tracking-[0.15em] uppercase text-taupe-700 hover:bg-cream-100 hover:text-ink-900 transition-colors"
                >
                  <Download size={13} className="text-gold-600" />
                  Download CV
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Mobile: logo + resume options top row, all nav links on second row */}
        <div className="md:hidden">
          <div className="flex items-center justify-between py-4">
            <a href="#" className="font-serif text-xl font-medium text-ink-900 tracking-tight">
              ZM
            </a>
            <div className="flex items-center gap-3">
              <a
                href="/documents/Zizipo_Mabongo_CV_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-gold-700 hover:text-gold-900 transition-colors"
              >
                View CV
              </a>
              <span className="text-cream-400 text-xs">|</span>
              <a
                href="/documents/Zizipo_Mabongo_CV_2026.pdf"
                download
                className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-gold-700 border-b border-gold-500 pb-px hover:text-gold-900 transition-colors"
              >
                Download CV
              </a>
            </div>
          </div>
          <div
            className={`flex items-center gap-5 overflow-x-auto pb-3 scrollbar-none border-t pt-3 ${
              isScrolled ? 'border-cream-300' : 'border-cream-200/60'
            }`}
            style={{ scrollbarWidth: 'none' }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] font-sans font-medium tracking-[0.18em] uppercase text-taupe-600 hover:text-ink-900 transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen bg-cream-50 overflow-hidden flex flex-col">
      {/* Vertical side accent */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3 z-10">
        <div className="w-px h-20 bg-cream-400" />
        <p
          className="text-xs text-taupe-400 tracking-[0.3em] uppercase font-sans"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Portfolio 2026
        </p>
        <div className="w-px h-20 bg-cream-400" />
      </div>

      <div className="flex-1 flex flex-col justify-center max-w-[1400px] mx-auto w-full px-8 pt-36 pb-16">
        {/* Label */}
        <AnimateIn direction="fade" delay={100}>
          <p className="section-label mb-6">
            IT Intern &nbsp;·&nbsp; South Africa
          </p>
        </AnimateIn>

        {/* Oversized name + photo row */}
        <div className="flex items-end justify-between flex-wrap gap-6 mb-8">
          {/* Name block — tight stacking */}
          <div className="flex flex-col">
            <AnimateIn direction="up" delay={200}>
              <h1
                className="font-serif font-light text-ink-900 select-none"
                style={{ fontSize: 'clamp(4rem, 11.5vw, 11rem)', lineHeight: '0.92' }}
              >
                Zizipo
              </h1>
            </AnimateIn>
            <AnimateIn direction="up" delay={300}>
              <h1
                className="font-serif font-light text-ink-900 select-none"
                style={{ fontSize: 'clamp(4rem, 11.5vw, 11rem)', lineHeight: '0.92' }}
              >
                Mabongo
              </h1>
            </AnimateIn>
          </div>

          {/* Photo — enlarged */}
          <AnimateIn direction="right" delay={400} className="flex-shrink-0">
            <div
              className="relative overflow-hidden"
              style={{ width: 'clamp(220px, 25vw, 340px)', height: 'clamp(290px, 33vw, 450px)' }}
            >
              <img
                src="/image.png"
                alt="Zizipo Mabongo"
                className="w-full h-full object-cover object-top transition-all duration-700 hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-400 to-gold-600" />
            </div>
          </AnimateIn>
        </div>

        {/* Gold rule */}
        <AnimateIn direction="fade" delay={520}>
          <div className="h-px bg-gradient-to-r from-gold-400 via-gold-600 to-transparent mb-8 max-w-2xl" />
        </AnimateIn>

        {/* Italic tagline */}
        <AnimateIn direction="up" delay={600}>
          <p className="font-serif font-light text-2xl md:text-3xl text-taupe-700 italic mb-4 max-w-2xl">
            Building innovative software that transforms ideas into meaningful digital experiences.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={700}>
          <p className="font-sans text-sm text-taupe-500 leading-relaxed max-w-md mb-10">
            I am a passionate Full Stack Software Developer who enjoys designing and building modern web applications from concept to deployment. With experience in frontend and backend development, database management, cloud technologies, and software engineering principles, I create secure, scalable, and user-focused digital solutions. I continuously expand my skills through real-world projects while striving to deliver software that makes a meaningful impact.
          </p>
        </AnimateIn>

        {/* CTAs */}
        <AnimateIn direction="up" delay={800} className="flex flex-wrap gap-4">
          <a href="#projects" className="btn-primary">
            View Work
            <ArrowRight size={15} />
          </a>
        </AnimateIn>
      </div>

      {/* Scroll cue */}
      <div className="flex justify-center pb-10">
        <a href="#about" className="flex flex-col items-center gap-2 text-taupe-400 hover:text-ink-900 transition-colors">
          <span className="text-xs tracking-widest uppercase font-sans">Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </div>

      {/* Background watermark */}
      <div
        className="absolute bottom-0 right-0 font-serif font-light text-cream-200 select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(6rem, 20vw, 22rem)' }}
        aria-hidden="true"
      >
        AI
      </div>

      {/* Contact card — bottom-right */}
      <div className="hidden lg:block absolute bottom-8 right-8 z-20">
        <AnimateIn direction="right" delay={950}>
          <div className="bg-cream-100/95 backdrop-blur-sm border border-cream-300 p-5 w-[256px] shadow-[0_4px_24px_rgba(140,110,60,0.1)]">
            {/* Mini profile */}
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-cream-300">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-cream-400 flex-shrink-0">
                <img
                  src="/image.png"
                  alt="Zizipo Mabongo"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-serif text-sm text-ink-900 leading-tight">Zizipo Mabongo</p>
                <p className="text-xs text-gold-700 font-sans tracking-wide mt-0.5">IT Intern</p>
              </div>
            </div>
            {/* Contact details */}
            <div className="space-y-3">
              <a
                href="tel:0739323096"
                className="flex items-center gap-2.5 group"
              >
                <Phone size={12} className="text-gold-600 flex-shrink-0" />
                <span className="text-xs font-sans text-taupe-600 group-hover:text-ink-900 transition-colors">
                  073 932 3096
                </span>
              </a>
              <a
                href="mailto:misszmabongo@gmail.com"
                className="flex items-center gap-2.5 group"
              >
                <Mail size={12} className="text-gold-600 flex-shrink-0" />
                <span className="text-xs font-sans text-taupe-600 group-hover:text-ink-900 transition-colors truncate">
                  misszmabongo@gmail.com
                </span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin size={12} className="text-gold-600 flex-shrink-0 mt-0.5" />
                <span className="text-xs font-sans text-taupe-600 leading-relaxed">
                  Gqeberha, Eastern Cape,<br />South Africa
                </span>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-white py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center gap-6 mb-20">
          <AnimateIn direction="left">
            <p className="section-label">About</p>
          </AnimateIn>
          <div className="flex-1 h-px bg-cream-300" />
          <AnimateIn direction="right">
            <span className="font-serif italic text-taupe-400 text-sm">01</span>
          </AnimateIn>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div>
            <AnimateIn direction="up" delay={100}>
              <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-ink-900 leading-tight mb-10">
                Crafting intelligent solutions with purpose & precision.
              </h2>
            </AnimateIn>

            <AnimateIn direction="up" delay={200}>
              <blockquote className="border-l-2 border-gold-500 pl-6 mb-10">
                <p className="font-serif italic text-lg text-taupe-700 leading-relaxed mb-3">
                  ""The beautiful thing about learning is that no one can take it away from you.""
                </p>
                <cite className="text-xs tracking-widest uppercase text-taupe-400 font-sans not-italic">
                  — — B.B. King
                </cite>
              </blockquote>
            </AnimateIn>

            <AnimateIn direction="up" delay={300}>
              <div className="flex flex-wrap gap-2">
                {TECHNICAL_SKILLS.map((interest) => (
                  <span
                    key={interest.name}
                    className="flex items-center gap-1.5 text-xs font-sans tracking-wide uppercase text-taupe-600 border border-cream-300 px-3 py-2 hover:border-gold-400 hover:text-ink-900 transition-colors"
                  >
                    <interest.icon size={11} className="text-gold-600" />
                    {interest.name}
                  </span>
                ))}
              </div>
            </AnimateIn>
          </div>

          {/* Right */}
          <div className="space-y-8">
            <AnimateIn direction="right" delay={100}>
              <p className="font-sans text-base text-taupe-600 leading-[1.85]">
                With an educational background in Business Applications and Information Systems,
                experience in Cybersecurity, and a strong foundation in customer-focused
                environments, I bring both technical expertise and business understanding to every
                challenge.
              </p>
            </AnimateIn>

            <AnimateIn direction="right" delay={200}>
              <p className="font-sans text-base text-taupe-600 leading-[1.85]">
                I believe technology should solve real-world problems and create measurable impact.
                My goal is to help organisations become more intelligent, efficient, and innovative
                through AI-powered solutions.
              </p>
            </AnimateIn>

            <div className="grid sm:grid-cols-2 gap-5 pt-4">
              <AnimateIn direction="up" delay={300}>
                <div className="border border-cream-300 p-6 hover:border-gold-400 transition-colors group">
                  <div className="flex items-center gap-3 mb-4">
                    <Eye size={16} className="text-gold-600" />
                    <span className="text-xs tracking-widest uppercase font-sans font-medium text-taupe-500">Vision</span>
                  </div>
                  <p className="font-sans text-sm text-taupe-600 leading-relaxed">
                    To design, develop, and deliver high-quality software solutions using modern technologies and industry best practices. I am committed to writing clean, maintainable code, continuously expanding my technical expertise, and building applications that provide meaningful value to users and organizations.
                  </p>
                </div>
              </AnimateIn>
              <AnimateIn direction="up" delay={400}>
                <div className="border border-cream-300 p-6 hover:border-gold-400 transition-colors group">
                  <div className="flex items-center gap-3 mb-4">
                    <Target size={16} className="text-gold-600" />
                    <span className="text-xs tracking-widest uppercase font-sans font-medium text-taupe-500">Mission</span>
                  </div>
                  <p className="font-sans text-sm text-taupe-600 leading-relaxed">
                    To become a leading Full Stack Software Developer, creating innovative, scalable, and user-focused software solutions that solve real-world challenges and drive digital transformation across industries.
                  </p>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-cream-100 py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center gap-6 mb-20">
          <AnimateIn direction="left">
            <p className="section-label">Experience</p>
          </AnimateIn>
          <div className="flex-1 h-px bg-cream-300" />
          <AnimateIn direction="right">
            <span className="font-serif italic text-taupe-400 text-sm">02</span>
          </AnimateIn>
        </div>

        <AnimateIn direction="up" delay={100} className="mb-16">
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-ink-900 leading-tight max-w-xl">
            Building expertise across technology & business.
          </h2>
        </AnimateIn>

        <div className="space-y-0">
          {EXPERIENCES.map((exp, index) => (
            <AnimateIn key={exp.title} direction="up" delay={index * 80}>
              <div className="group border-t border-cream-300 py-8 grid md:grid-cols-[200px_1fr_80px] gap-6 md:gap-10 items-start hover:bg-white transition-colors duration-300 px-2">
                <div>
                  <p className="font-sans font-medium text-ink-900 text-sm mb-1">{exp.company}</p>
                  <p className="flex items-center gap-1.5 text-xs text-taupe-400 font-sans">
                    <Calendar size={11} />
                    {exp.period}
                  </p>
                  {exp.current && (
                    <span className="inline-block mt-2 text-xs tracking-wider uppercase font-sans font-medium text-gold-700 border border-gold-400 px-2 py-0.5">
                      Current
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-serif text-xl text-ink-900 mb-2 group-hover:text-gold-800 transition-colors">
                    {exp.title}
                  </h3>
                  <p className="font-sans text-sm text-taupe-500 leading-relaxed">{exp.description}</p>
                </div>

                <div className="text-right hidden md:block">
                  <span className="font-serif italic text-5xl text-cream-300 group-hover:text-cream-400 transition-colors select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </AnimateIn>
          ))}
          <div className="border-t border-cream-300" />
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const cardCls = 'bg-cream-50 p-10 group hover:bg-white transition-colors h-full flex flex-col cursor-pointer';

  return (
    <section id="projects" className="bg-gold-100 py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center gap-6 mb-20">
          <AnimateIn direction="left">
            <p className="section-label">Projects</p>
          </AnimateIn>
          <div className="flex-1 h-px bg-sand-300" />
          <AnimateIn direction="right">
            <span className="font-serif italic text-taupe-500 text-sm">03</span>
          </AnimateIn>
        </div>

        <AnimateIn direction="up" delay={100} className="mb-16">
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-ink-900 leading-tight max-w-xl">
            Software solutions that solve real-world problems.
          </h2>
        </AnimateIn>

        <div className="grid md:grid-cols-3 gap-px bg-sand-300">
          {PROJECTS.map((project, i) => (
            <AnimateIn key={project.title} direction="up" delay={i * 120}>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardCls}
                >
                  <div className="flex items-start justify-between mb-8">
                    <span className="font-serif italic text-4xl text-sand-300 group-hover:text-gold-300 transition-colors select-none">
                      {project.index}
                    </span>
                    <project.icon size={20} className="text-gold-600 mt-1" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink-900 mb-2">{project.title}</h3>
                  <p className="text-xs tracking-widest uppercase font-sans text-gold-700 mb-6">{project.role}</p>
                  <p className="font-sans text-sm text-taupe-600 leading-relaxed mb-8 flex-grow">{project.description}</p>
                  <div className="h-px bg-cream-300 group-hover:bg-cream-400 transition-colors mb-5" />
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((f) => (
                      <span key={f} className="text-xs font-sans text-taupe-600 border border-cream-300 px-2 py-1">
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs tracking-widest uppercase font-sans text-gold-600 group-hover:text-gold-800 transition-colors">
                    <span>View Project</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ) : (
                <div className={cardCls}>
                  <div className="flex items-start justify-between mb-8">
                    <span className="font-serif italic text-4xl text-sand-300 group-hover:text-gold-300 transition-colors select-none">
                      {project.index}
                    </span>
                    <project.icon size={20} className="text-gold-600 mt-1" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink-900 mb-2">{project.title}</h3>
                  <p className="text-xs tracking-widest uppercase font-sans text-gold-700 mb-6">{project.role}</p>
                  <p className="font-sans text-sm text-taupe-600 leading-relaxed mb-8 flex-grow">{project.description}</p>
                  <div className="h-px bg-cream-300 group-hover:bg-cream-400 transition-colors mb-5" />
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((f) => (
                      <span key={f} className="text-xs font-sans text-taupe-600 border border-cream-300 px-2 py-1">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('All');

  const filteredCerts = CERTIFICATIONS.filter((cert) => {
    const matchesSearch =
      cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProvider = selectedProvider === 'All' || cert.issuer === selectedProvider;
    return matchesSearch && matchesProvider;
  });

  return (
    <section id="education" className="bg-cream-50 py-28 md:py-40">
      {selectedCert && (
        <CertificateModal certification={selectedCert} onClose={() => setSelectedCert(null)} />
      )}

      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center gap-6 mb-20">
          <AnimateIn direction="left">
            <p className="section-label">Education & Credentials</p>
          </AnimateIn>
          <div className="flex-1 h-px bg-cream-300" />
          <AnimateIn direction="right">
            <span className="font-serif italic text-taupe-400 text-sm">04</span>
          </AnimateIn>
        </div>

        <AnimateIn direction="up" delay={100} className="mb-16">
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-ink-900 leading-tight max-w-2xl">
            Continuous learning in AI, technology & business.
          </h2>
        </AnimateIn>

        {/* Education cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-24">
          <AnimateIn direction="up" delay={200}>
            <div className="border border-cream-300 p-8 hover:border-gold-400 transition-colors h-full">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap size={16} className="text-gold-600" />
                <span className="section-label">Formal Education</span>
              </div>
              <h3 className="font-serif text-2xl text-ink-900 mb-2">National Diploma in ICT</h3>
              <p className="text-sm text-gold-700 font-sans font-medium tracking-wide mb-4">Walter Sisulu University</p>
              <p className="text-sm text-taupe-500 font-sans leading-relaxed mb-6">
                Building a strong foundation in Information and Communication Technology.
              </p>
              <div className="flex gap-4">
                <a
                  href="/certificates/academic_record.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex-1 justify-center text-xs py-3"
                >
                  <Eye size={15} />
                  View
                </a>
                <a
                  href="/certificates/academic_record.pdf"
                  download="academic_record.pdf"
                  className="btn-primary flex-1 justify-center text-xs py-3"
                >
                  <Download size={15} />
                  Download
                </a>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn direction="up" delay={300}>
            <div className="border border-cream-300 p-8 hover:border-gold-400 transition-colors h-full">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Award size={16} className="text-gold-600" />
                  <span className="section-label">Industry Certification</span>
                </div>
                <a
                  href="/certificates/CompTIA_Network+_ce_certificate.pdf"
                  download
                  className="p-2 border border-cream-300 text-taupe-500 hover:border-gold-500 hover:text-gold-700 transition-colors"
                  title="Download"
                >
                  <Download size={14} />
                </a>
              </div>
              <h3 className="font-serif text-2xl text-ink-900 mb-2">CompTIA Network+</h3>
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle size={13} className="text-gold-600" />
                <span className="text-xs tracking-widest uppercase font-sans text-gold-700">Verified</span>
              </div>
              <div className="space-y-1.5 text-sm font-sans">
                <p className="text-taupe-500">Credential:{' '}
                  <a
                    href="https://www.credly.com/badges/caa6a45a-0df6-49c9-bf29-1a4a17b7e17c/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-gold-700 hover:text-gold-900 underline underline-offset-2 transition-colors"
                  >
                    7BZFDPFQ4FE4QCSJ
                  </a>
                </p>
                <p className="text-taupe-500">Active: <span className="text-ink-700">January 2025 – January 2028</span></p>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Certifications */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <AnimateIn direction="up" delay={100}>
            <div>
              <p className="section-label mb-2">Certifications</p>
              <h3 className="font-serif text-3xl font-light text-ink-900">
                {filteredCerts.length} of {CERTIFICATIONS.length} credentials
              </h3>
            </div>
          </AnimateIn>

          <AnimateIn direction="right" delay={200}>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-taupe-400" />
                <input
                  type="text"
                  placeholder="Search certifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white border border-cream-300 pl-9 pr-8 py-2.5 text-sm font-sans text-ink-800 placeholder:text-taupe-400 focus:outline-none focus:border-gold-500 transition-colors w-56"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-taupe-400 hover:text-ink-800 transition-colors">
                    <XCircle size={13} />
                  </button>
                )}
              </div>
              <div className="relative">
                <Filter size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-taupe-400" />
                <select
                  value={selectedProvider}
                  onChange={(e) => setSelectedProvider(e.target.value)}
                  className="appearance-none bg-white border border-cream-300 pl-9 pr-8 py-2.5 text-sm font-sans text-ink-800 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                >
                  {PROVIDERS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-taupe-400 pointer-events-none" />
              </div>
            </div>
          </AnimateIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCerts.map((cert, i) => (
            <AnimateIn key={cert.id} direction="up" delay={i * 35}>
              <button
                onClick={() => setSelectedCert(cert)}
                className="cert-card text-left w-full group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-8 h-8 border border-cream-300 group-hover:border-gold-400 flex items-center justify-center transition-colors">
                    <Award size={13} className="text-gold-600" />
                  </div>
                  <span className="text-xs font-mono text-taupe-400">{cert.date}</span>
                </div>
                <h4 className="font-sans text-sm font-medium text-ink-900 leading-snug mb-2 line-clamp-2">
                  {cert.name}
                </h4>
                <p className="text-xs text-gold-700 font-sans mb-3">{cert.issuer}</p>
                <div className="h-px bg-cream-200 group-hover:bg-gold-300 transition-colors mb-3" />
                <p className="text-xs font-sans text-taupe-400 flex items-center gap-1">
                  <Eye size={11} />
                  View details
                </p>
              </button>
            </AnimateIn>
          ))}
        </div>

        {filteredCerts.length === 0 && (
          <AnimateIn direction="fade">
            <div className="text-center py-20 border border-cream-300">
              <Award size={36} className="text-cream-400 mx-auto mb-4" />
              <p className="font-sans text-sm text-taupe-400 mb-4">No certifications found.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedProvider('All'); }}
                className="text-xs tracking-widest uppercase font-sans text-gold-700 hover:text-gold-900 transition-colors"
              >
                Clear filters
              </button>
            </div>
          </AnimateIn>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const inputCls =
    'w-full bg-transparent border-b border-cream-400 py-3 text-sm font-sans text-ink-900 placeholder:text-taupe-400 focus:outline-none focus:border-gold-500 transition-colors';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    emailjs.sendForm(
      'service_31st9br',
      'template_portfolio',
      e.currentTarget,
      'uinmwzLKzi5oG9DCZ'
    )
    .then(() => {
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    })
    .catch(() => {
      alert('Something went wrong, please try again.');
    });
  };

  return (
    <section id="contact" className="bg-cream-50 py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center gap-6 mb-20">
          <AnimateIn direction="left">
            <p className="section-label">Contact</p>
          </AnimateIn>
          <div className="flex-1 h-px bg-cream-300" />
          <AnimateIn direction="right">
            <span className="font-serif italic text-taupe-400 text-sm">05</span>
          </AnimateIn>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <AnimateIn direction="up" delay={100}>
              <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl text-ink-900 leading-tight mb-10">
                Let's build something intelligent together.
              </h2>
            </AnimateIn>

            <AnimateIn direction="up" delay={200} className="space-y-6 mb-12">
              <a href="mailto:misszmabongo@gmail.com" className="flex items-center gap-5 group">
                <div className="w-10 h-10 border border-cream-300 group-hover:border-gold-600 flex items-center justify-center transition-colors flex-shrink-0">
                  <Mail size={15} className="text-gold-600" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase font-sans text-taupe-500 mb-0.5">Email</p>
                  <p className="text-sm font-sans text-ink-800 group-hover:text-gold-700 transition-colors">misszmabongo@gmail.com</p>
                </div>
              </a>
              <a href="https://github.com/ZizipoMabongo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 group">
                <div className="w-10 h-10 border border-cream-300 group-hover:border-gold-600 flex items-center justify-center transition-colors flex-shrink-0">
                  <Github size={15} className="text-gold-600" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase font-sans text-taupe-500 mb-0.5">GitHub</p>
                  <p className="text-sm font-sans text-ink-800 group-hover:text-gold-700 transition-colors">Zizi-output</p>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/zizipo-mabongo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 group">
                <div className="w-10 h-10 border border-cream-300 group-hover:border-gold-600 flex items-center justify-center transition-colors flex-shrink-0">
                  <Linkedin size={15} className="text-gold-600" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase font-sans text-taupe-500 mb-0.5">LinkedIn</p>
                  <p className="text-sm font-sans text-ink-800 group-hover:text-gold-700 transition-colors">Zizipo Mabongo</p>
                </div>
              </a>
            </AnimateIn>

            <AnimateIn direction="up" delay={300}>
              <div className="border border-cream-300 p-6 hover:border-gold-400 transition-colors">
                <div className="flex items-center gap-4">
                  <FileText size={16} className="text-gold-600" />
                  <div className="flex-1">
                    <p className="text-sm font-sans text-ink-900 font-medium">Download My CV</p>
                    <p className="text-xs text-taupe-500 font-sans mt-0.5">Full resume — 2026</p>
                  </div>
                  <a
                    href="/documents/Zizipo_Mabongo_CV_2026.pdf"
                    download
                    className="flex items-center gap-1.5 text-xs font-sans tracking-widest uppercase text-gold-600 hover:text-gold-800 transition-colors"
                  >
                    <Download size={13} />
                    Download
                  </a>
                </div>
              </div>
            </AnimateIn>
          </div>

          <AnimateIn direction="right" delay={200}>
            <form onSubmit={handleSubmit} className="space-y-8">
              {[
                { id: 'name', label: 'Name', type: 'text', placeholder: 'Your full name', field: 'name' as const, name: 'from_name' },
                { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com', field: 'email' as const, name: 'from_email' },
                { id: 'subject', label: 'Subject', type: 'text', placeholder: "What's this about?", field: 'subject' as const, name: 'subject' },
              ].map(({ id, label, type, placeholder, field, name }) => (
                <div key={id}>
                  <label className="block text-xs tracking-widest uppercase font-sans text-taupe-500 mb-2">{label}</label>
                  <input
                    type={type}
                    name={name}
                    required
                    value={formData[field]}
                    onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                    placeholder={placeholder}
                    className={inputCls}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs tracking-widest uppercase font-sans text-taupe-500 mb-2">Message</label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className={`${inputCls} resize-none`}
                />
              </div>
              <button
                type="submit"
                className="btn-gold w-full justify-center"
              >
                Send Message
                <Send size={14} />
              </button>
            </form>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cream-100 border-t border-cream-300 py-10">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <span className="font-serif text-xl text-ink-900">ZM</span>
            <p className="text-xs font-sans text-taupe-600 tracking-wide">
              &copy; {new Date().getFullYear()} Zizipo Mabongo. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="/documents/Zizipo_Mabongo_CV_2026.pdf" download className="flex items-center gap-1.5 text-xs tracking-widest uppercase font-sans text-taupe-600 hover:text-gold-700 transition-colors">
              <FileText size={13} />
              CV
            </a>
            <a href="mailto:misszmabongo@gmail.com" className="text-taupe-600 hover:text-gold-600 transition-colors"><Mail size={17} /></a>
            <a href="https://github.com/Zizi-output" target="_blank" rel="noopener noreferrer" className="text-taupe-600 hover:text-gold-600 transition-colors"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/zizipo-mabongo-763544167" target="_blank" rel="noopener noreferrer" className="text-taupe-600 hover:text-gold-600 transition-colors"><Linkedin size={17} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
