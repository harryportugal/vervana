import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../context/I18nContext';
import { Copy } from './ui/Copy';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const StackedCardsSection = () => {
  const { t } = useI18n();
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const cardsData = [
    {
      id: '01',
      number: '01',
      title: t('card1_title'),
      description: t('card1_desc'),
      tags: t('card1_tags'),
      accentColor: 'rgba(154, 255, 28, 0.25)',
      visualType: 'ripple'
    },
    {
      id: '02',
      number: '02',
      title: t('card2_title'),
      description: t('card2_desc'),
      tags: t('card2_tags'),
      accentColor: 'rgba(40, 200, 150, 0.25)',
      visualType: 'wave'
    },
    {
      id: '03',
      number: '03',
      title: t('card3_title'),
      description: t('card3_desc'),
      tags: t('card3_tags'),
      accentColor: 'rgba(100, 180, 255, 0.25)',
      visualType: 'crystal'
    },
    {
      id: '04',
      number: '04',
      title: t('card4_title'),
      description: t('card4_desc'),
      tags: t('card4_tags'),
      accentColor: 'rgba(154, 255, 28, 0.35)',
      visualType: 'grid'
    }
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = cardsRef.current.filter(Boolean);
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Animação de entrada dos cards ao scrollar com suavidade e stacking
      cards.forEach((card, index) => {
        if (index === 0) return; // O primeiro card já fica fixado no topo

        gsap.fromTo(
          card,
          { y: 60, scale: 0.97 },
          {
            y: 0,
            scale: 1,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 45%',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stacked-section" id="engineers" ref={sectionRef}>
      <div className="stacked-container">
        
        {/* LADO ESQUERDO: Pinned / Sticky Content */}
        <div className="stacked-left-column">
          <div className="stacked-left-sticky">
            
            {/* Eyebrow Badge */}
            <Copy animateOnScroll={true} delay={0.05}>
              <div className="stacked-eyebrow">
                <span className="eyebrow-dot" />
                <span className="eyebrow-text">{t('stacked_eyebrow')}</span>
              </div>
            </Copy>

            {/* Headline Principal (Sem Caixa Alta, Menor, Alinhado à Esquerda) */}
            <Copy animateOnScroll={true} delay={0.15}>
              <h2 className="stacked-headline">
                {t('stacked_headline')}
              </h2>
            </Copy>

            {/* Descrição em parágrafo (Alinhado à Esquerda) */}
            <Copy animateOnScroll={true} delay={0.25}>
              <p className="stacked-body-text">
                {t('stacked_body')}
              </p>
            </Copy>

          </div>
        </div>

        {/* ESCULTURA 3D DE TRANSIÇÃO ENTRE COLUNAS */}
        <div className="stacked-sculpture-divider" aria-hidden="true">
          <div className="sculpture-cone-glow" />
          <svg className="sculpture-svg" viewBox="0 0 120 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0C60 100 110 150 110 200C110 250 60 300 0 400V0Z" fill="url(#metalGrad)" opacity="0.85" />
            <defs>
              <linearGradient id="metalGrad" x1="0" y1="0" x2="120" y2="400" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E2E8F0" />
                <stop offset="0.4" stopColor="#94A3B8" />
                <stop offset="0.7" stopColor="#475569" />
                <stop offset="1" stopColor="#0F172A" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* LADO DIREITO: 4 Cards Empilháveis (Stacking Scroll) */}
        <div className="stacked-right-column">
          {cardsData.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`stack-card stack-card-${index + 1}`}
              style={{
                '--card-index': index,
                '--accent-color': card.accentColor
              }}
            >
              {/* Header do Card: Título + Número */}
              <div className="stack-card-header">
                <h3 className="stack-card-title">{card.title}</h3>
                <span className="stack-card-number">{card.number}</span>
              </div>

              {/* Fundo Visual 3D do Card */}
              <div className={`stack-card-visual visual-${card.visualType}`}>
                {card.visualType === 'ripple' && (
                  <div className="visual-laptop-ripple">
                    <div className="ripple-circle r1" />
                    <div className="ripple-circle r2" />
                    <div className="ripple-circle r3" />
                  </div>
                )}
                {card.visualType === 'wave' && (
                  <div className="visual-green-wave">
                    <div className="wave-glow" />
                  </div>
                )}
                {card.visualType === 'crystal' && (
                  <div className="visual-crystal-light">
                    <div className="crystal-flare" />
                  </div>
                )}
                {card.visualType === 'grid' && (
                  <div className="visual-lime-matrix">
                    <div className="matrix-glow" />
                  </div>
                )}
              </div>

              {/* Footer do Card: Descrição + Badges/Pills */}
              <div className="stack-card-footer">
                <p className="stack-card-description">{card.description}</p>
                <div className="stack-card-tags">
                  {Array.isArray(card.tags) && card.tags.map((tag, idx) => (
                    <span key={idx} className="stack-tag-pill">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default StackedCardsSection;
