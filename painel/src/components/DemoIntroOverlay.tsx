'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

export function DemoIntroOverlay() {
  const [visivel, setVisivel] = useState(true);
  const [saindo, setSaindo] = useState(false);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    if (!visivel || saindo) return;

    const intervalo = setInterval(() => {
      setProgresso((prev) => {
        if (prev >= 100) {
          clearInterval(intervalo);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(intervalo);
  }, [visivel, saindo]);

  useEffect(() => {
    if (progresso >= 100 && visivel && !saindo) {
      const autoTimer = setTimeout(() => {
        entrarNaDemo();
      }, 1000);
      return () => clearTimeout(autoTimer);
    }
  }, [progresso, visivel, saindo]);

  const entrarNaDemo = () => {
    if (saindo) return;
    setSaindo(true);
    window.dispatchEvent(new CustomEvent('demo-iniciada'));
    setTimeout(() => {
      setVisivel(false);
      setSaindo(false);
    }, 600);
  };

  const reiniciarDemo = () => {
    setProgresso(0);
    setSaindo(false);
    setVisivel(true);
  };

  if (!visivel) {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex items-center">
        <button
          type="button"
          onClick={reiniciarDemo}
          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-medium text-white/80 hover:text-white transition-all cursor-pointer border border-white/15"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          }}
          title="Reiniciar apresentação inicial de portfólio"
        >
          <RotateCcw className="w-3.5 h-3.5 text-white/70" />
          <span>Modo Demo</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-700 ${
        saindo
          ? 'opacity-0 scale-[0.98] blur-sm pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      style={{
        background: 'transparent',
      }}
    >
      {/* Box Exclusivamente Vidro / Pure Glassmorphism */}
      <div
        className="relative w-full max-w-md rounded-3xl p-8 border select-none transition-all duration-500 overflow-hidden text-center"
        style={{
          background: 'rgba(255, 255, 255, 0.04)',
          backdropFilter: 'blur(36px) saturate(190%)',
          WebkitBackdropFilter: 'blur(36px) saturate(190%)',
          borderColor: 'rgba(255, 255, 255, 0.18)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.25), inset 0 -1px 0 rgba(255, 255, 255, 0.05)',
        }}
      >
        {/* Top Tag Monocromática */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[10px] font-mono tracking-wider text-white/80 uppercase">
            <span>PORTFÓLIO · DEMO INTERATIVA</span>
          </div>
        </div>

        {/* Nome / Título Limpo */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
            Client Hunter Pro
          </h1>
          <p className="text-xs text-white/60 font-light mt-1.5 leading-relaxed">
            Suíte de Prospecção Multicanal &amp; Business Intelligence
          </p>
        </div>

        {/* Loading Minimalista e Elegante */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50 px-0.5">
            <span>
              {progresso < 100 ? 'Inicializando subsistemas...' : 'Ambiente pronto.'}
            </span>
            <span className="text-white/80 font-medium">{progresso}%</span>
          </div>

          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden border border-white/10 p-[1px]">
            <div
              className="h-full bg-gradient-to-r from-white/60 via-white to-white/90 rounded-full transition-all duration-150 shadow-[0_0_10px_rgba(255,255,255,0.4)]"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>

        {/* Ação Primária em Vidro Puro */}
        <button
          type="button"
          onClick={entrarNaDemo}
          className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-2xl text-xs font-semibold text-white transition-all cursor-pointer border border-white/20 hover:border-white/35 active:scale-[0.98]"
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.14)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
          }}
        >
          <span>Explorar Demonstração</span>
          <ArrowRight className="w-3.5 h-3.5 text-white/80" />
        </button>
      </div>
    </div>
  );
}
