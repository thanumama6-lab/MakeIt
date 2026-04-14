'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Menu, X, ArrowRight, ChevronDown, Mail, Phone, Calendar,
  Bot, Zap, Mic, Share2, CheckCircle2, Star, Youtube, Linkedin,
  Cpu, Brain, Workflow
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import FluidCursor from '@/components/fluid-cursor';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const Logo = () => (
  <div className="flex items-center gap-1 group cursor-pointer">
    <div className="flex items-center">
      <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Make</span>
      <span className="text-xl sm:text-2xl font-bold text-emerald-500 tracking-tight">It</span>
    </div>
    <div className="relative ml-1.5 sm:ml-2 w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
      <div className="absolute inset-0 bg-emerald-500/20 rounded-lg blur-sm group-hover:bg-emerald-500/30 transition-all duration-500"></div>
      <svg viewBox="0 0 100 100" className="w-5 h-5 sm:w-6 sm:h-6 relative z-10">
        <path 
          d="M50 20 L80 35 L80 65 L50 80 L20 65 L20 35 Z" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="6"
          className="text-slate-900"
        />
        <circle cx="50" cy="50" r="15" className="text-emerald-500 fill-current animate-pulse" />
        <path d="M50 20 V10 M80 35 L90 30 M80 65 L90 70 M50 80 V90 M20 65 L10 70 M20 35 L10 30" 
          stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-emerald-500" />
      </svg>
    </div>
    <span className="text-[10px] sm:text-xs font-bold text-slate-500 self-end mb-1 ml-0.5 tracking-widest uppercase">AI</span>
  </div>
);

/* ─── Header ─── */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#features', label: 'Abstractions' },
    { href: '#process', label: 'The Path' },
    { href: '#faq', label: 'Inquiry' },
    { href: '#contact', label: 'Connect' },
  ];

  return (
    <header
      id="header"
      className={`fixed top-4 sm:top-5 md:top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 w-[95%] max-w-7xl px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full ${
        scrolled ? 'glass-nav shadow-2xl shadow-indigo-500/10 scale-95' : 'bg-white/20 backdrop-blur-md border border-white/30'
      }`}
    >
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <a href="#" className="hover:opacity-80 transition-opacity">
            <Logo />
          </a>

          <nav className="hidden md:flex items-center space-x-6 lg:space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 hover:text-emerald-500 font-medium transition-all duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a href="#contact">
              <Button className="bg-slate-900 hover:bg-emerald-600 text-white rounded-full px-4 sm:px-5 md:px-6 py-2 text-sm sm:text-base transition-all duration-500 hover:shadow-lg hover:shadow-emerald-500/20">
                Initiate
              </Button>
            </a>
          </nav>

          <button
            className="md:hidden text-slate-900"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden mt-3 sm:mt-4 py-3 sm:py-4 space-y-2 sm:space-y-3 animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-slate-700 hover:text-emerald-500 py-2 sm:py-3 text-center text-base sm:text-lg"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block">
              <Button className="bg-slate-900 hover:bg-emerald-600 text-white w-full rounded-full py-3 text-base sm:text-lg">
                Initiate
              </Button>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white liquid-bg pt-20">
      {/* Surreal Animated Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-[-5%] top-[15%] w-72 h-72 rounded-full bg-emerald-400/10 animate-morph blur-3xl" />
        <div className="absolute right-[5%] top-[20%] w-96 h-96 rounded-full bg-indigo-400/10 animate-float-complex blur-3xl" />
        <div className="absolute left-[20%] bottom-[10%] w-64 h-64 rounded-full bg-rose-400/10 animate-perspective blur-3xl" />
      </div>

      {/* Floating Geometry */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-emerald-500 rounded-full animate-float-complex" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-indigo-500 rotate-45 animate-float-complex" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-6 h-6 border-2 border-rose-500 animate-perspective" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-card mb-10 animate-fade-in border-emerald-500/20">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm text-slate-600 font-medium tracking-widest uppercase">The Architecture of Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 sm:mb-8 text-slate-900 animate-slide-in-up tracking-tighter leading-none">
            Scale the <span className="text-gradient-surreal">Impossible</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-500 mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto leading-relaxed font-light px-4" style={{ animationDelay: '0.2s' }}>
            We are a full-service AI Agentic Agency. We don't just build tools; we design autonomous ecosystems that transcend traditional workflows, turning your boldest visions into operational reality and unlocking your business's maximum potential.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 sm:mb-16 md:mb-20 px-4">
            <a href="#capabilities">
              <Button className="bg-slate-900 hover:bg-emerald-600 text-white rounded-full px-6 sm:px-8 md:px-10 py-4 sm:py-6 md:py-8 text-base sm:text-lg md:text-xl font-medium transition-all duration-500 group overflow-hidden relative">
                <span className="relative z-10 flex items-center gap-3">View Capabilities <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" /></span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline" className="rounded-full px-6 sm:px-8 md:px-10 py-4 sm:py-6 md:py-8 text-base sm:text-lg md:text-xl font-medium border-slate-200 text-slate-900 hover:bg-slate-50 transition-all duration-500 group overflow-hidden relative">
                <span className="relative z-10">The Initiation</span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Button>
            </a>
          </div>

          {/* Surreal Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10 md:mt-12 max-w-5xl mx-auto px-4">
            {[
              { stat: '100+', label: 'Ecosystems Breathed' },
              { stat: '10X', label: 'Operational Efficiency' },
              { stat: '24/7', label: 'Autonomous Uptime' },
              { stat: 'ROI', label: 'Driven Manifestation' }
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 group hover:scale-105 transition-all duration-700 cursor-default border-white/50">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-1 sm:mb-2 group-hover:text-emerald-500 transition-colors duration-500">{item.stat}</div>
                <div className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest font-semibold">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}

/* ─── Services/Features ─── */
function Services() {
  const { ref, visible } = useInView();

  const services = [
    {
      icon: Brain,
      title: 'Neural Architecture',
      desc: 'We design the cognitive core of your business. Autonomous agents that think, learn, and adapt to your unique operational DNA.',
      color: 'from-emerald-400 to-cyan-400',
    },
    {
      icon: Cpu,
      title: 'Quantum Workflows',
      desc: 'Beyond simple automation. We build multi-dimensional processes that execute with zero latency across your entire stack.',
      color: 'from-indigo-400 to-purple-400',
    },
    {
      icon: Mic,
      title: 'Ethereal Voice',
      desc: 'AI auditory interfaces so natural they feel human. Handle global operations with voices that resonate and understand.',
      color: 'from-rose-400 to-orange-400',
    },
    {
      icon: Zap,
      title: 'Instant Synthesis',
      desc: 'Real-time data transformation and content generation. Watch as your brand evolves at the speed of thought.',
      color: 'from-amber-400 to-yellow-400',
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.02),transparent_50%)]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center max-w-4xl mx-auto mb-16 sm:mb-20 md:mb-24 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-slate-900 tracking-tight">
            The <span className="text-gradient-surreal">Abstractions</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-500 font-light max-w-2xl mx-auto">
            Deconstructing complexity into elegant, autonomous systems. Each shard represents a pillar of the impossible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 max-w-6xl mx-auto">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`group relative glass-card rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-10 hover:shadow-2xl transition-all duration-700 hover:-translate-y-4 border-white/40 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${svc.color} opacity-0 group-hover:opacity-5 transition-opacity duration-700 rounded-[2.5rem]`} />
              
              <div className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-2xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-br ${svc.color} p-0.5 mb-4 sm:mb-6 md:mb-8 transform group-hover:rotate-12 transition-transform duration-500`}>
                <div className="w-full h-full bg-white rounded-[1.2rem] sm:rounded-[1.3rem] md:rounded-[1.4rem] flex items-center justify-center">
                  <svc.icon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-slate-900 group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-slate-900 group-hover:text-emerald-500 transition-colors duration-500">{svc.title}</h3>
              <p className="text-base sm:text-lg text-slate-500 leading-relaxed font-light group-hover:text-slate-600 transition-colors duration-500">
                {svc.desc}
              </p>

              <div className="mt-8 flex items-center gap-2 text-emerald-500 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                Explore Shard <ArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Process ─── */
function Process() {
  const { ref, visible } = useInView();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { num: '01', title: 'The Awakening', desc: 'We dive into the collective consciousness of your business to identify the dormant potential for automation.' },
    { num: '02', title: 'Neural Sculpting', desc: 'Our architects design the impossible — custom AI structures that bridge the gap between dream and reality.' },
    { num: '03', title: 'The Manifestation', desc: 'We breathe life into the systems, integrating them seamlessly into your existing operational fabric.' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section id="process" className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-16 sm:mb-20 md:mb-24 text-center text-slate-900 tracking-tight">
            The <span className="text-gradient-circuit">Path</span>
          </h2>

          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">
            {/* Steps Navigation */}
            <div className="flex lg:flex-col gap-3 sm:gap-4 lg:gap-6 w-full lg:w-1/3 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
              {steps.map((step, i) => (
                <button
                  key={i}
                  className={`group relative text-left p-4 sm:p-6 lg:p-8 rounded-[1.5rem] sm:rounded-[2rem] transition-all duration-700 flex-shrink-0 min-w-[200px] sm:min-w-[250px] lg:min-w-auto ${
                    activeStep === i 
                    ? 'glass-card shadow-xl scale-105 border-emerald-500/30' 
                    : 'hover:bg-white/50 opacity-40 hover:opacity-100'
                  }`}
                  onClick={() => setActiveStep(i)}
                >
                  <div className={`text-xs sm:text-sm font-bold mb-1 sm:mb-2 tracking-widest uppercase transition-colors duration-500 ${
                    activeStep === i ? 'text-emerald-500' : 'text-slate-400'
                  }`}>
                    Phase {step.num}
                  </div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900">{step.title}</h3>
                  {activeStep === i && (
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  )}
                </button>
              ))}
            </div>

            {/* Visual Representation */}
            <div className="w-full lg:w-2/3 h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] relative group">
              <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] border border-white shadow-2xl overflow-hidden">
                {/* Abstract "Brain/Path" Visual */}
                <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-8 md:p-12">
                  <div className="relative w-full h-full">
                    {/* Floating Orbs */}
                    <div className={`absolute top-1/4 left-1/4 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full bg-emerald-400/20 blur-2xl transition-all duration-1000 ${activeStep === 0 ? 'scale-150 opacity-100' : 'scale-50 opacity-0'}`} />
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 rounded-full bg-indigo-400/20 blur-3xl transition-all duration-1000 ${activeStep === 1 ? 'scale-150 opacity-100' : 'scale-50 opacity-0'}`} />
                    <div className={`absolute bottom-1/4 right-1/4 w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full bg-rose-400/20 blur-2xl transition-all duration-1000 ${activeStep === 2 ? 'scale-150 opacity-100' : 'scale-50 opacity-0'}`} />
                    
                    {/* Step Description Content */}
                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto px-4">
                      {steps.map((step, i) => (
                        <div
                          key={i}
                          className={`absolute transition-all duration-1000 ${
                            activeStep === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                          }`}
                        >
                          <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4 sm:mb-6">{step.title}</h4>
                          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-500 leading-relaxed font-light">{step.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const { ref, visible } = useInView();

  const testimonials = [
    {
      name: 'Elowen Thorne',
      role: 'Curator of Systems',
      text: 'MakeIt didn\'t just automate our tasks; they re-architected our reality. The efficiency we now experience feels like magic.',
      stars: 5,
    },
    {
      name: 'Caspian Vane',
      role: 'Architect of Growth',
      text: 'Our workflows now flow with a biological precision. It\'s as if the AI is an extension of our own collective intent.',
      stars: 5,
    },
    {
      name: 'Lyra Belacqua',
      role: 'Director of Vision',
      text: 'The expertise provided was beyond technical—it was visionary. Our operational fabric has been forever transformed.',
      stars: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 sm:py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(251,113,133,0.02),transparent_50%)]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-center text-slate-900 tracking-tight">
            The <span className="text-gradient-surreal">Echoes</span>
          </h2>
          <p className="text-center text-slate-500 mb-16 sm:mb-20 md:mb-24 max-w-2xl mx-auto font-light text-base sm:text-lg md:text-xl">
            Voices from those who have stepped through the portal of transformation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-10 hover:shadow-2xl transition-all duration-700 hover:-translate-y-4 border-white/40 group">
                <div className="flex mb-6 scale-90 origin-left group-hover:scale-100 transition-transform duration-500">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>
                <p className="text-slate-500 mb-6 sm:mb-8 leading-relaxed font-light text-base sm:text-lg italic group-hover:text-slate-700 transition-colors duration-500">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 group-hover:text-emerald-500 transition-colors duration-500">{t.name}</div>
                    <div className="text-[10px] sm:text-xs md:text-sm text-slate-400 uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQ() {
  const { ref, visible } = useInView();
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      q: 'How does an AI Agentic Agency differ from a standard AI tool?',
      a: 'A standard tool is a static utility. As an Agentic Agency, we provide end-to-end services including strategy, custom architectural design, and ongoing optimization of autonomous systems that act on your behalf to solve complex business problems.',
    },
    {
      q: 'Can these agents integrate with our existing stack?',
      a: 'Yes. Our manifestation process involves deep integration with your current tools (CRMs, ERPs, APIs, etc.) ensuring that the AI ecosystem functions as a seamless extension of your existing operational fabric.',
    },
    {
      q: 'How do you ensure the AI agents stay aligned with our business goals?',
      a: 'We implement "Neural Sculpting" where we define the core intent and guardrails for every agent. Combined with continuous monitoring and iterative feedback loops, we ensure the systems always work toward your maximum potential.',
    },
    {
      q: 'What kind of ROI can we expect?',
      a: 'Most of our partners see a 10X increase in operational efficiency within the first 6 months. By automating high-value complex tasks, we reduce overhead while significantly increasing your output and scalability.',
    },
  ];

  return (
    <section id="faq" className="py-20 sm:py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-16 sm:mb-20 md:mb-24 text-center text-slate-900 tracking-tight">
            The <span className="text-gradient-surreal">Inquiry</span>
          </h2>

          <div className="space-y-6 mt-12">
            {faqs.map((faq, i) => (
              <div key={i} className={`glass-card rounded-2xl sm:rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 border-white/40 ${openFAQ === i ? 'shadow-xl scale-[1.02]' : 'hover:scale-[1.01]'}`}>
                <button
                  className="w-full px-6 sm:px-8 py-5 sm:py-6 md:py-8 flex justify-between items-center text-left"
                  onClick={() => setOpenFAQ(openFAQ === i ? -1 : i)}
                >
                  <span className="text-base sm:text-lg md:text-xl font-bold text-slate-900">{faq.q}</span>
                  <div className={`p-2 rounded-full transition-all duration-500 ${openFAQ === i ? 'bg-emerald-500 text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>
                <div 
                  className={`transition-all duration-500 overflow-hidden ${
                    openFAQ === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className={`px-6 sm:px-8 pb-5 sm:pb-6 md:pb-8 text-base sm:text-lg text-slate-500 font-light leading-relaxed`}>
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ─── */
function Contact() {
  const { ref, visible } = useInView();
  const [submitted, setSubmitted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://hook.eu2.make.com/gaqtlbh2dvh12zfw4hhi1q87hop37e4f', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message
        })
      });

      if (response.ok) {
        setShowSuccess(true);
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        
        setTimeout(() => {
          setShowSuccess(false);
          setSubmitted(false);
        }, 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-24 right-4 sm:right-8 z-50 animate-fade-in">
          <div className="bg-emerald-500 text-white px-6 py-3 rounded-full shadow-lg shadow-emerald-500/30 font-semibold text-base sm:text-lg">
            Initiation transmitted
          </div>
        </div>
      )}
      
      {/* Immersive Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-400/5 blur-[120px] rounded-full animate-morph" />
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/5 blur-[120px] rounded-full animate-morph" style={{ animationDelay: '-2s' }} />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div
          ref={ref}
          className={`max-w-7xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Visual & Info */}
            <div className="lg:col-span-5 space-y-8 sm:space-y-12">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold tracking-[0.2em] uppercase mb-6">
                  Phase: Connection
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 tracking-tight leading-[0.9]">
                  Begin the <span className="text-gradient-circuit">Initiation</span>
                </h2>
                <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-md">
                  Reach across the void. Let's discuss how our autonomous ecosystems can materialize your business's maximum potential.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                {[
                  { icon: Mail, label: 'Transmission', value: 'makeit.querry@gmail.com', color: 'text-emerald-500' },
                  { icon: Calendar, label: 'The Alignment', value: 'Discovery Session', color: 'text-rose-500' },
                ].map((item, i) => (
                  <div key={i} className="group flex items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] bg-slate-50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 border border-transparent hover:border-slate-100">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500 ${item.color}`}>
                      <item.icon size={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">{item.label}</div>
                      <div className="text-base sm:text-lg font-bold text-slate-900">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7 relative">
              {/* Glass Portal Card */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-br from-emerald-500/20 via-indigo-500/10 to-rose-500/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                
                <form 
                  onSubmit={handleSubmit} 
                  className="relative glass-card p-6 sm:p-8 md:p-10 lg:p-16 rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] border-white/60 shadow-2xl backdrop-blur-3xl overflow-hidden"
                >
                  {/* Subtle Scan Line Effect */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent animate-scan-line pointer-events-none" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">Your Identity</label>
                      <input
                        type="text"
                        placeholder="Full Name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 rounded-[1rem] sm:rounded-[1.25rem] md:rounded-[1.5rem] bg-slate-100/50 border-none focus:bg-white focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all text-base sm:text-lg placeholder:text-slate-300 font-light"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">The Frequency</label>
                      <input
                        type="email"
                        placeholder="Email Address"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 rounded-[1rem] sm:rounded-[1.25rem] md:rounded-[1.5rem] bg-slate-100/50 border-none focus:bg-white focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all text-base sm:text-lg placeholder:text-slate-300 font-light"
                      />
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-2">The Vision</label>
                    <textarea
                      placeholder="Tell us about the impossible..."
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 rounded-[1rem] sm:rounded-[1.5rem] md:rounded-[2rem] bg-slate-100/50 border-none focus:bg-white focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all resize-none text-base sm:text-lg placeholder:text-slate-300 font-light"
                    />
                  </div>

                  <div className="mt-12">
                    <Button
                      type="submit"
                      disabled={submitted}
                      className={`w-full h-14 sm:h-16 md:h-18 lg:h-20 rounded-[1.5rem] sm:rounded-[1.75rem] md:rounded-[2rem] font-bold text-base sm:text-lg md:text-xl transition-all duration-700 relative overflow-hidden group/btn ${
                        submitted ? 'bg-emerald-500 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-4">
                        {submitted ? (
                          <>
                            <CheckCircle2 size={28} className="w-6 h-6 sm:w-7 sm:h-7 animate-bounce" />
                            Transmission Sent
                          </>
                        ) : (
                          <>
                            Send Transmission
                            <ArrowRight size={24} className="w-5 h-5 sm:w-6 sm:h-6 group-hover/btn:translate-x-2 transition-transform duration-500" />
                          </>
                        )}
                      </span>
                      {!submitted && (
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-indigo-500 to-rose-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-700" />
                      )}
                    </Button>
                  </div>

                  <p className="mt-8 text-center text-slate-400 text-sm font-light">
                    By initiating, you agree to step through the portal of transformation.
                  </p>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 sm:py-20 md:py-24 relative overflow-hidden">
      {/* Particle Background Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 md:gap-16 mb-12 sm:mb-16 md:mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-1 mb-6 sm:mb-8">
              <div className="flex items-center">
                <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Make</span>
                <span className="text-2xl sm:text-3xl font-bold text-emerald-400 tracking-tight">It</span>
              </div>
              <span className="text-xs font-bold text-slate-500 self-end mb-1 ml-1 tracking-widest uppercase">AI</span>
            </div>
            <p className="text-slate-400 text-base sm:text-lg md:text-xl font-light max-w-sm leading-relaxed">
              Deconstructing complexity, manifestng autonomy. The architects of your next reality.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-xs sm:text-sm uppercase tracking-widest text-emerald-400 mb-6 sm:mb-8">The Map</h4>
            <ul className="space-y-3 sm:space-y-4 text-base sm:text-lg font-light text-slate-400">
              <li><a href="#features" className="hover:text-white transition-colors duration-300">Abstractions</a></li>
              <li><a href="#process" className="hover:text-white transition-colors duration-300">The Path</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors duration-300">Inquiry</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors duration-300">Initiation</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-xs sm:text-sm uppercase tracking-widest text-emerald-400 mb-6 sm:mb-8">Frequencies</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 transition-all duration-500 group">
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 transition-all duration-500 group">
                <Youtube size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 transition-all duration-500 group">
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 sm:pt-10 md:pt-12 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <div className="text-slate-500 text-sm sm:text-base font-light tracking-wide">© 2026 MakeIt AI. Manifested by Maan Singh Bais.</div>
          <div className="flex gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Flux</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Being</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Why AI Agents? ─── */
function WhyAgents() {
  const { ref, visible } = useInView();
  return (
    <section className="py-20 sm:py-24 md:py-32 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.1),transparent_50%)]" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 tracking-tight">
              Why <span className="text-emerald-400">AI Agents?</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-400 font-light mb-6 sm:mb-8 md:mb-10 leading-relaxed">
              Traditional automation follows rules. AI Agents follow <span className="text-white font-medium">intent</span>. They don't just execute tasks; they solve problems, learn from feedback, and evolve with your business.
            </p>
            <div className="space-y-4 sm:space-y-6">
              {[
                { title: 'Maximum Potential', desc: 'Free your human talent from the mundane to focus on high-level strategy and creativity.' },
                { title: 'Infinite Scalability', desc: 'Deploy a workforce that grows instantly without the overhead of traditional hiring.' },
                { title: 'Precision & Speed', desc: 'Execute complex operations 24/7 with zero fatigue and unmatched accuracy.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <CheckCircle2 size={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">{item.title}</h4>
                    <p className="text-sm sm:text-base text-slate-400 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] order-first lg:order-last">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 rounded-[2rem] sm:rounded-[3rem] lg:rounded-[4rem] animate-morph" />
            <div className="absolute inset-4 sm:inset-6 md:inset-8 lg:inset-10 bg-slate-800 rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] lg:rounded-[3rem] border border-white/10 flex items-center justify-center overflow-hidden">
              <div className="text-center p-6 sm:p-8 md:p-10 lg:p-12">
                <Brain size={120} className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 text-emerald-400 mx-auto mb-4 sm:mb-6 md:mb-8 animate-pulse" />
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-widest uppercase text-slate-500">Neural Core Active</div>
                <div className="mt-4 flex gap-2 justify-center">
                  {[1, 2, 3].map((n) => <div key={n} className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: `${n * 0.2}s` }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Capabilities ─── */
function Capabilities() {
  const { ref, visible } = useInView();
  const caps = [
    {
      title: 'Autonomous Sales Agents',
      desc: 'AI agents that prospect, qualify, and book meetings on autopilot, integrating with your CRM to drive pipeline growth without human intervention.',
      features: ['Lead Scoring', 'Email Outreach', 'Calendar Booking', 'CRM Sync']
    },
    {
      title: 'Customer Support Ecosystems',
      desc: 'Deploy 24/7 intelligent support agents that resolve 80% of queries instantly across voice, chat, and email, escalating only complex cases.',
      features: ['Multilingual', 'Sentiment Analysis', 'Knowledge Base Sync', 'Instant Resolution']
    },
    {
      title: 'Internal Ops Automation',
      desc: 'Seamlessly connect your business tools. Automate data entry, report generation, and cross-platform syncing with zero latency.',
      features: ['Data Pipelines', 'ERP Integration', 'Real-time Reporting', 'Error Handling']
    },
    {
      title: 'Marketing Intelligence',
      desc: 'AI agents that analyze market trends, generate optimized content, and manage social engagement to maintain your brand\'s dominance.',
      features: ['Content Gen', 'Trend Tracking', 'Engagement Bots', 'Performance Analytics']
    }
  ];

  return (
    <section id="capabilities" className="py-20 sm:py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div ref={ref} className={`text-center max-w-4xl mx-auto mb-16 sm:mb-20 md:mb-24 transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-slate-900 tracking-tight">
            Strategic <span className="text-gradient-surreal">Capabilities</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-500 font-light max-w-3xl mx-auto leading-relaxed">
            As a dedicated AI Agentic Agency, we provide end-to-end services designed to maximize your business potential through intelligent automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {caps.map((cap, i) => (
            <div key={i} className="glass-card rounded-[1.5rem] sm:rounded-[1.75rem] md:rounded-[2rem] p-6 sm:p-8 md:p-10 hover:shadow-2xl transition-all duration-700 border-white/40">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 text-slate-900">{cap.title}</h3>
              <p className="text-base sm:text-lg text-slate-500 font-light mb-6 sm:mb-8 leading-relaxed">{cap.desc}</p>
              <div className="flex flex-wrap gap-2">
                {cap.features.map((feat, j) => (
                  <span key={j} className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold tracking-widest uppercase">
                    {feat}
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

/* ─── Main Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <FluidCursor />
      <Header />
      <main className="flex-1">
        <Hero />
        <WhyAgents />
        <Capabilities />
        <Services />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}