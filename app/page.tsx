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
    return () => window.removeEventListener("mousemove", handleMouseMove);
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
      <section id="architecture" className="section">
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
      <section id="stack" className="section">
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
      <section id="services" className="section">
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

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="heading-lg">Featured Projects</h2>
          <p className="text-large" style={{ marginBottom: '3rem' }}>Enterprise-grade solutions solving real business problems.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {/* Project 1 */}
            <div className="glass-card spotlight" ref={addToRefs} style={{ padding: '0' }}>
              <div style={{ padding: '3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '2rem' }}>
                  <div>
                    <h3 className="heading-lg" style={{ marginBottom: '0.5rem' }}>IHM Tech POS System</h3>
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
                    
                    {/* Desktop Monitor SVG Mockup */}
                    <div className="absolute z-10 transform -translate-x-12 md:-translate-x-16 -translate-y-4 rotate-y-[5deg]">
                      <svg width="340" height="240" viewBox="0 0 340 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="336" height="200" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                        <rect x="2" y="2" width="336" height="24" rx="12" fill="#1e293b" />
                        <circle cx="16" cy="14" r="4" fill="#ef4444" />
                        <circle cx="30" cy="14" r="4" fill="#f59e0b" />
                        <circle cx="44" cy="14" r="4" fill="#10b981" />
                        <path d="M140 204 L160 238 H180 L200 204 Z" fill="#334155" />
                        <rect x="120" y="234" width="100" height="4" rx="2" fill="#475569" />
                        
                        {/* Mock Dashboard UI inside monitor */}
                        <rect x="12" y="36" width="60" height="150" rx="4" fill="#1e293b" />
                        <rect x="18" y="44" width="48" height="6" rx="3" fill="#334155" />
                        <rect x="18" y="58" width="48" height="6" rx="3" fill="#334155" />
                        <rect x="18" y="72" width="36" height="6" rx="3" fill="#334155" />
                        
                        <rect x="80" y="36" width="75" height="40" rx="6" fill="#0ea5e9" fillOpacity="0.2" stroke="#0ea5e9" strokeWidth="1" />
                        <rect x="165" y="36" width="75" height="40" rx="6" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1" />
                        <rect x="250" y="36" width="75" height="40" rx="6" fill="#8b5cf6" fillOpacity="0.2" stroke="#8b5cf6" strokeWidth="1" />
                        
                        <rect x="80" y="86" width="245" height="100" rx="6" fill="#1e293b" />
                        <path d="M90 170 Q130 130 160 150 T220 120 T310 140" stroke="#0ea5e9" strokeWidth="2" fill="none" />
                      </svg>
                      {/* CSS Glow overlay */}
                      <div className="absolute inset-0 bg-blue-500/5 blur-xl rounded-full"></div>
                    </div>

                    {/* Mobile/Tablet SVG Mockup */}
                    <div className="absolute z-20 transform -translate-x-[110px] md:-translate-x-[150px] translate-y-12 rotate-y-[15deg] rotate-x-[5deg]">
                      <svg width="100" height="200" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="96" height="196" rx="16" fill="#0f172a" stroke="#475569" strokeWidth="3" />
                        <rect x="40" y="10" width="20" height="4" rx="2" fill="#334155" />
                        
                        {/* Mobile UI */}
                        <rect x="12" y="24" width="76" height="60" rx="8" fill="#1e293b" />
                        <rect x="20" y="34" width="40" height="8" rx="4" fill="#3b82f6" />
                        <rect x="20" y="50" width="60" height="4" rx="2" fill="#334155" />
                        
                        <rect x="12" y="94" width="34" height="34" rx="6" fill="#10b981" fillOpacity="0.2" />
                        <rect x="54" y="94" width="34" height="34" rx="6" fill="#f59e0b" fillOpacity="0.2" />
                        
                        <rect x="12" y="138" width="76" height="40" rx="6" fill="#1e293b" />
                      </svg>
                      <div className="absolute inset-0 bg-emerald-500/10 blur-xl rounded-full"></div>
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
                    <h3 className="heading-lg" style={{ marginBottom: '0.5rem' }}>HKRION POS SaaS Platform</h3>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <span className="text-gradient" style={{ fontWeight: 600 }}>Architecture: Microservices + Cross-Platform</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>Next.js</span>
                    <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(79, 124, 255, 0.1)', color: 'var(--primary)', borderRadius: '6px', fontSize: '0.85rem' }}>NestJS</span>
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '3rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Business Problem</h4>
                    <p className="text-muted" style={{ marginBottom: '2rem' }}>
                      Businesses needed a scalable, multi-tenant POS platform with automated subscription billing and a unified experience across web and desktop environments.
                    </p>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Solution & Features</h4>
                    <ul className="text-muted" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <li>Designed and developed a comprehensive multi-tenant SaaS POS platform from the ground up.</li>
                      <li>Built a highly responsive web application utilizing Next.js, backed by a robust NestJS backend.</li>
                      <li>Developed a native cross-platform desktop application using Electron.js.</li>
                      <li>Integrated automated payment gateways for seamless subscription and billing management.</li>
                    </ul>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
                    <span className="text-muted">System Architecture Diagram</span>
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

          <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', color: 'var(--text-muted)' }}>
            <a href="https://linkedin.com/in/ilham-hkr-69273a333" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              LinkedIn
            </a>
            <a href="https://github.com/hkrilham" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              GitHub
            </a>
            <a href="https://hkrion.com" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              hkrion.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
