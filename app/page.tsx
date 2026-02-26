"use client";

import { useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Monitor, ExternalLink, Terminal } from 'lucide-react';

export default function LinkTree() {
  const containerRef = useRef<HTMLDivElement>(null);

  const links = [
    { title: 'Meu Portfólio (Em breve)', url: '#', active: false, icon: <Monitor size={20} /> },
    { title: 'LinkedIn', url: 'https://www.linkedin.com/in/thiago-militao2007/', active: true, icon: <Linkedin size={20} /> },
    { title: 'GitHub', url: 'https://github.com/ThiagoMilitao', active: true, icon: <Github size={20} /> },
    { title: 'E-mail / Contato', url: 'mailto:thiago.militao2007@gmail.com', active: true, icon: <Mail size={20} /> },
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top } = containerRef.current.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      containerRef.current.style.setProperty('--mouse-x', `${x}px`);
      containerRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main 
      ref={containerRef}
      className="relative min-h-screen bg-black text-slate-100 flex flex-col items-center justify-center p-6 overflow-hidden selection:bg-emerald-500/30"
    >
      {/* Background Effect */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(16, 185, 129, 0.15), transparent 80%)`,
        }}
      />

      <div className="absolute inset-0 z-[-1] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 w-full max-w-[400px] text-center">
        
        {/* Ícone de Desenvolvedor no lugar da Foto */}
        <div className="relative w-24 h-24 mx-auto mb-6 group">
            <div className="absolute inset-0 bg-emerald-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
            <div className="relative w-24 h-24 bg-slate-950 border-2 border-emerald-500 rounded-full flex items-center justify-center text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <Terminal size={40} strokeWidth={2.5} />
            </div>
        </div>

        <h1 className="text-2xl font-black mb-1 tracking-tight uppercase">Thiago Militão</h1>
        <p className="text-emerald-500/80 text-xs font-mono mb-10 tracking-widest uppercase italic">
          &gt; Desenvolvedor Full Stack _
        </p>

        {/* Lista de Links */}
        <div className="space-y-4">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target={link.url.startsWith('mailto') ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className={`group relative block w-full p-[1px] rounded-xl transition-all duration-300 ${
                link.active 
                ? 'hover:scale-[1.02] active:scale-[0.98]' 
                : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 transition-opacity duration-300 ${link.active && 'group-hover:opacity-100'}`} />
              
              <div className="relative bg-slate-950/90 rounded-xl p-4 border border-white/10 flex items-center justify-between px-6">
                <div className="flex items-center gap-3">
                  <span className={`${link.active ? 'text-emerald-500' : 'text-slate-600'}`}>
                    {link.icon}
                  </span>
                  <span className={`font-bold tracking-wide transition-colors duration-300 ${
                      link.active ? 'group-hover:text-white text-slate-300' : 'text-slate-600'
                  }`}>
                      {link.title}
                  </span>
                </div>
                
                {link.active && (
                  <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-all text-emerald-500" />
                )}
              </div>
            </a>
          ))}
        </div>

        <footer className="mt-16 font-mono text-[11px] text-slate-600 uppercase tracking-widest">
          <p>© 2026 • Desenvolvido com Next.js</p>
        </footer>
      </div>
    </main>
  );
}