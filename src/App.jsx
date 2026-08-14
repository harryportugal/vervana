import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustAwards } from './components/TrustAwards';
import { StackedCardsSection } from './components/StackedCardsSection';
import { VervanaLogo3D } from './components/VervanaLogo3D';

export default function App() {
  useEffect(() => {
    // 1. Força o navegador a SEMPRE iniciar no topo máximo (y: 0) ao recarregar a página
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // 2. Inicialização do Lenis Smooth Scroll no React
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Garante que o Lenis inicie no topo imediatamente (0px)
    lenis.scrollTo(0, { immediate: true });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="app">
          <Header />

          {/* Logo 3D em Camada Global de Topo */}
          <div className="hero-3d-glass-wrapper">
            <VervanaLogo3D />
          </div>

          <main id="main">
            <Hero />
            <TrustAwards />
            <StackedCardsSection />
          </main>
        </div>
      </I18nProvider>
    </ThemeProvider>
  );
}
