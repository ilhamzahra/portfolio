"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const spotlightRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      spotlightRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty("--mouse-x", `${x}px`);
        el.style.setProperty("--mouse-y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });
    
    // Add small delay to ensure DOM is ready
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !spotlightRefs.current.includes(el)) {
      spotlightRefs.current.push(el);
    }
  };

  return (
    <main>
      {/* Background Effects */}
      <div className="bg-grid"></div>
      <div className="bg-mesh"></div>

      {/* Hero Section */}
      <section className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '120px' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
            <div className="fade-in-up">
              <h1 className="heading-xl">
                Digital Solutions <span className="text-gradient">Engineer</span>
              </h1>
              <p className="text-large delay-1 fade-in-up" style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
                Building intelligent software, enterprise applications, AI-powered systems, and scalable digital experiences for modern businesses.
              </p>
              <p className="text-muted delay-2 fade-in-up" style={{ fontSize: '1.1rem', maxWidth: '600px', marginBottom: '2.5rem' }}>
                I design and develop end-to-end software solutions that help businesses automate operations, improve productivity, and accelerate digital transformation.
              </p>
              <div className="delay-3 fade-in-up" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="#projects" className="btn btn-primary">Explore Projects</a>
                <a href="#contact" className="btn btn-outline">Let's Build Together</a>
              </div>
            </div>

            {/* Hero Right: Portrait & Floating Cards */}
            <div className="fade-in-up delay-3" style={{ position: 'relative', height: '500px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div className="glass-card spotlight" ref={addToRefs} style={{ width: '320px', height: '320px', borderRadius: '50%', padding: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
                <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden' }}>
                  <Image 
                    src="/profile.png" 
                    alt="M. Ilham" 
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    style={{ objectFit: 'cover' }}
                    priority
                    unoptimized
                  />
                </div>
              </div>


            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Architecture Flow Section */}
      <section id="architecture" className="section reveal">
        <div className="container">
          <h2 className="heading-lg text-center" style={{ marginBottom: '4rem' }}>Enterprise Architecture Flow</h2>
          
          <div className="glass-card spotlight" ref={addToRefs} style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '100px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  💻
                </div>
                <span style={{ fontWeight: 500 }}>Client</span>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>Web/Mobile</span>
              </div>

              <div style={{ color: 'var(--primary)', animation: 'pulse-glow 2s infinite' }}>➔</div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '100px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  ⚡
                </div>
                <span style={{ fontWeight: 500 }}>Frontend</span>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>Next.js/Flutter</span>
              </div>

              <div style={{ color: 'var(--primary)', animation: 'pulse-glow 2s infinite 0.2s' }}>➔</div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '100px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  🔌
                </div>
                <span style={{ fontWeight: 500 }}>API Gateway</span>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>REST/GraphQL</span>
              </div>

              <div style={{ color: 'var(--primary)', animation: 'pulse-glow 2s infinite 0.4s' }}>➔</div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '100px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  ⚙️
                </div>
                <span style={{ fontWeight: 500 }}>Backend</span>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>Laravel/NestJS</span>
              </div>

              <div style={{ color: 'var(--primary)', animation: 'pulse-glow 2s infinite 0.6s' }}>➔</div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '100px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  🗄️
                </div>
                <span style={{ fontWeight: 500 }}>Database</span>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>PostgreSQL/Redis</span>
              </div>

              <div style={{ color: 'var(--primary)', animation: 'pulse-glow 2s infinite 0.8s' }}>➔</div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '100px' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  🤖
                </div>
                <span style={{ fontWeight: 500 }}>AI / Cloud</span>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>AWS/OpenAI</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section id="stack" className="section reveal">
        <div className="container">
          <h2 className="heading-lg">Technology Stack</h2>
          <p className="text-large" style={{ marginBottom: '3rem' }}>Powering modern enterprise applications.</p>
          
          <div className="grid-3">
            {[
              { title: "Frontend", tools: ["Next.js", "React", "Flutter", "TypeScript", "Tailwind CSS"] },
              { title: "Backend", tools: ["Laravel", "Node.js", "NestJS", "Express"] },
              { title: "Database", tools: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"] },
              { title: "Cloud & DevOps", tools: ["Docker", "GitHub Actions", "Linux", "Vercel", "AWS", "Nginx"] },
              { title: "Artificial Intelligence", tools: ["OpenAI", "Google Gemini", "AI Agents", "LangChain", "RAG"] },
            ].map((stack, idx) => (
              <div key={idx} className="glass-card spotlight" ref={addToRefs}>
                <h3 className="heading-md" style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>{stack.title}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {stack.tools.map(tool => (
                    <span key={tool} style={{ padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', fontSize: '0.9rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section reveal">
        <div className="container">
          <h2 className="heading-lg">Enterprise Services</h2>
          <p className="text-large" style={{ marginBottom: '3rem' }}>End-to-end software development solutions.</p>
          
          <div className="grid-4">
            {[
              "Enterprise Software", "Business Websites", "Mobile Applications", "POS Systems", 
              "Inventory Systems", "ERP Solutions", "CRM Development", "Business Automation", 
              "API Development", "AI Integration", "Cloud Deployment", "Dashboard Systems"
            ].map((service, idx) => (
              <div key={idx} className="glass-card spotlight" ref={addToRefs} style={{ padding: '1.5rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '120px' }}>
                <span style={{ fontWeight: 500 }}>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section reveal">
        <div className="container">
          <h2 className="heading-lg">Professional Experience</h2>
          <p className="text-large" style={{ marginBottom: '3rem' }}>Building and scaling enterprise businesses.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-card spotlight" ref={addToRefs}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <div>
                  <h3 className="heading-md" style={{ color: 'var(--text-main)', marginBottom: '0.2rem' }}>Founder & Lead Software Engineer</h3>
                  <div style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '1.1rem' }}>IHM Tech / HKRION</div>
                </div>
                <div style={{ padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Present
                </div>
              </div>
              <p className="text-muted" style={{ lineHeight: '1.7' }}>
                Founded and lead the engineering of two highly successful enterprise-grade SaaS POS platforms. Architected scalable microservices backends using Node.js & NestJS, highly responsive web applications with Next.js, cross-platform native desktop apps with Electron.js, and Android apps with Flutter. Successfully deployed these systems to active real-world businesses, digitizing their entire operational workflows.
              </p>
            </div>

            <div className="glass-card spotlight" ref={addToRefs}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <div>
                  <h3 className="heading-md" style={{ color: 'var(--text-main)', marginBottom: '0.2rem' }}>Independent Software Architect</h3>
                  <div style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '1.1rem' }}>Freelance & Consulting</div>
                </div>
                <div style={{ padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '99px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Previous
                </div>
              </div>
              <p className="text-muted" style={{ lineHeight: '1.7' }}>
                Developed robust web applications and custom software solutions for various B2B and retail clients. Specialized in full-stack development (Laravel, React, PostgreSQL), modernizing business operations, and delivering end-to-end digital transformations tailored to unique business models.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section reveal">
        <div className="container">
          <h2 className="heading-lg">Featured Projects</h2>
          <p className="text-large" style={{ marginBottom: '3rem' }}>Enterprise-grade solutions solving real business problems.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {/* Project 1 */}
            <div className="glass-card spotlight" ref={addToRefs} style={{ padding: '0' }}>
              <div style={{ padding: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '2rem' }}>
                  <div>
                    <h3 className="heading-lg" style={{ marginBottom: '0.5rem' }}>
                      <a href="https://ihmtech.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
                        IHM Tech POS System
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      </a>
                    </h3>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <span className="text-gradient" style={{ fontWeight: 600 }}>Architecture: Modern Laravel Enterprise System</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>Laravel</span>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>MySQL</span>
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '3rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Business Problem</h4>
                    <p className="text-muted" style={{ marginBottom: '2rem' }}>
                      Various businesses, from mobile shops to restaurants, needed a highly adaptable and modern system to manage complex operations like IMEI tracking, warranty, and comprehensive customer/supplier relationships.
                    </p>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Solution & Features</h4>
                    <ul className="text-muted" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <li>Engineered a fully modern Laravel POS system dynamically designed to suit all types of businesses.</li>
                      <li>Developed specialized modules for phone shops including IMEI serial tracking and automated warranty management.</li>
                      <li>Implemented a comprehensive digital QR Menu ordering system specifically tailored for restaurant operations.</li>
                      <li>Integrated deep financial tools including credit management, and full customer/supplier lifecycle tracking.</li>
                    </ul>
                  </div>
                  <div className="relative w-full h-[350px] md:h-[400px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#050816] to-[#0a0f25] flex items-center justify-center perspective-[1000px]">
                    
                    {/* Desktop Monitor Image Mockup */}
                    <div className="absolute z-10 transform -translate-x-12 md:-translate-x-16 -translate-y-4 rotate-y-[5deg] w-[340px] h-[240px] rounded-xl overflow-hidden border-2 border-[#1e293b] shadow-2xl shadow-black/50">
                      <Image 
                        src="/pos-desktop.png" 
                        alt="POS Desktop Dashboard" 
                        fill 
                        style={{ objectFit: 'cover', objectPosition: 'top' }} 
                        unoptimized 
                      />
                      {/* CSS Glow overlay */}
                      <div className="absolute inset-0 bg-blue-500/5 blur-xl rounded-full pointer-events-none"></div>
                    </div>

                    {/* Mobile/Tablet Image Mockup */}
                    <div className="absolute z-20 transform -translate-x-[110px] md:-translate-x-[150px] translate-y-12 rotate-y-[15deg] rotate-x-[5deg] w-[110px] h-[220px] rounded-[16px] overflow-hidden border-[3px] border-[#334155] shadow-2xl shadow-black/60 bg-[#0f172a]">
                      <Image 
                        src="/pos-mobile.png" 
                        alt="POS Mobile Dashboard" 
                        fill 
                        style={{ objectFit: 'cover', objectPosition: 'top' }} 
                        unoptimized 
                      />
                      <div className="absolute inset-0 bg-emerald-500/10 blur-xl rounded-full pointer-events-none"></div>
                    </div>

                    {/* POS Printer & Receipt */}
                    <div className="absolute z-30 transform translate-x-24 md:translate-x-32 translate-y-16 -rotate-y-[15deg]">
                      
                      {/* Animated Receipt */}
                      <div className="absolute bottom-[80px] left-[15px] w-[70px] h-[100px] bg-white rounded-t-sm shadow-lg overflow-hidden animate-[print-receipt_4s_ease-out_infinite] flex flex-col p-2 gap-1 z-10">
                        <div className="w-full text-[6px] text-center font-bold text-slate-800 mb-1">IHM POS</div>
                        <div className="w-full h-1 bg-slate-200 rounded"></div>
                        <div className="w-4/5 h-1 bg-slate-200 rounded"></div>
                        <div className="w-3/5 h-1 bg-slate-200 rounded"></div>
                        <div className="mt-auto pt-1 border-t border-slate-300 w-full flex justify-between">
                          <div className="w-1/2 h-1.5 bg-slate-400 rounded"></div>
                        </div>
                      </div>

                      {/* Printer Hardware SVG */}
                      <svg width="100" height="120" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-20">
                        <path d="M5 20 C 5 10, 15 5, 25 5 L 75 5 C 85 5, 95 10, 95 20 L 95 115 C 95 118, 92 120, 89 120 L 11 120 C 8 120, 5 118, 5 115 Z" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
                        <path d="M0 40 L 100 40 L 100 120 L 0 120 Z" fill="#1e293b" />
                        <rect x="10" y="10" width="80" height="6" rx="3" fill="#020617" />
                        <circle cx="20" cy="55" r="4" fill="#22c55e" />
                        <circle cx="32" cy="55" r="4" fill="#ef4444" />
                        <rect x="60" y="52" width="24" height="6" rx="2" fill="#0f172a" />
                      </svg>
                    </div>

                    {/* Laser Barcode Scanner Area */}
                    <div className="absolute z-40 transform translate-x-32 md:translate-x-44 -translate-y-12 rotate-y-[10deg]">
                      <div className="w-20 h-24 border-2 border-dashed border-white/20 rounded-lg relative overflow-hidden bg-white/5 backdrop-blur-sm flex items-center justify-center">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
                          <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
                          <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
                          <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
                        </svg>
                        <div className="absolute w-full h-0.5 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,1),_0_0_25px_rgba(239,68,68,1)] animate-[scan-laser_2s_linear_infinite]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="glass-card spotlight" ref={addToRefs} style={{ padding: '0' }}>
              <div style={{ padding: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '2rem' }}>
                  <div>
                    <h3 className="heading-lg" style={{ marginBottom: '0.5rem' }}>
                      <a href="https://hkrion.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
                        HKRION POS SaaS Platform
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      </a>
                    </h3>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <span className="text-gradient" style={{ fontWeight: 600 }}>Architecture: Microservices + Cross-Platform</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', maxWidth: '350px', justifyContent: 'flex-end' }}>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>Node.js</span>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>Next.js</span>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>NestJS</span>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>PostgreSQL</span>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '6px', fontSize: '0.85rem' }}>Electron Desktop</span>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(14, 165, 233, 0.1)', color: '#0ea5e9', borderRadius: '6px', fontSize: '0.85rem' }}>Flutter Android</span>
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '3rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Business Problem</h4>
                    <p className="text-muted" style={{ marginBottom: '2rem' }}>
                      The market lacked a truly universal POS system suitable for ALL business types. Merchants needed a modern UI experience that scales effortlessly across web, desktop, and mobile platforms without sacrificing performance.
                    </p>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Solution & Features</h4>
                    <ul className="text-muted" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <li>Engineered a highly advanced multi-tenant SaaS POS platform utilizing cutting-edge technologies.</li>
                      <li>Designed a breathtaking, ultra-modern UI/UX ensuring minimal training time for retail staff.</li>
                      <li>Developed a blazing fast Web App (Next.js), a robust Desktop App (Electron), and a native Android App (Flutter).</li>
                      <li>Architected a scalable Node.js/NestJS microservices backend powered by PostgreSQL for high-volume transactions.</li>
                    </ul>
                  </div>
                  <div className="relative w-full h-[350px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#050816] to-[#0a0f25] flex flex-col items-center justify-center gap-6">
                    {/* Abstract Tech Stack Visual */}
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-slate-300 shadow-[0_0_15px_rgba(79,124,255,0.2)]">Web</div>
                      <div className="w-8 h-1 bg-gradient-to-r from-blue-500/50 to-emerald-500/50 rounded-full animate-[pulse_2s_ease-in-out_infinite]"></div>
                      <div className="w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-400 shadow-[0_0_30px_rgba(79,124,255,0.3)]">API Core</div>
                      <div className="w-8 h-1 bg-gradient-to-r from-blue-500/50 to-purple-500/50 rounded-full animate-[pulse_2s_ease-in-out_infinite_1s]"></div>
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-slate-300 shadow-[0_0_15px_rgba(139,92,246,0.2)]">PgSQL</div>
                    </div>
                    <div className="flex gap-4 items-center mt-2">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-xs font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">Desktop</div>
                      <div className="w-16 h-16 rounded-2xl bg-sky-500/5 border border-sky-500/20 flex items-center justify-center text-xs font-bold text-sky-400 shadow-[0_0_15px_rgba(14,165,233,0.1)]">Android</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="section" style={{ borderTop: '1px solid var(--border-color)', marginTop: '4rem', paddingBottom: '4rem' }}>
        <div className="container text-center">
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>Ready to Scale Your Business?</h2>
          <p className="text-large" style={{ margin: '0 auto 3rem' }}>
            Let's discuss how intelligent software architecture can transform your operations.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
            <a href="mailto:hkr.ilham@gmail.com" className="btn btn-primary">
              Contact Engineering
            </a>
            <a href="https://wa.me/94756655555" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              WhatsApp Connect
            </a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="https://linkedin.com/in/ilham-hkr-69273a333" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all text-sm font-medium">
              LinkedIn
            </a>
            <a href="https://github.com/hkrilham" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all text-sm font-medium">
              GitHub
            </a>
            <a href="https://hkrion.com" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all text-sm font-medium">
              hkrion.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
