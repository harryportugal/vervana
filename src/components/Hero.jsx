import React from 'react';
import { useI18n } from '../context/I18nContext';
import { ButtonWithIcon } from './ui/ButtonWithIcon';
import { Copy } from './ui/Copy';

export const Hero = () => {
  const { lang } = useI18n();

  return (
    <section className="new-hero" id="hero">
      {/* Glows ambientais de fundo */}
      <div className="hero-glow-left" aria-hidden="true" />
      <div className="hero-glow-right" aria-hidden="true" />

      <div className="hero-inner">
        {/* Título gigante com animação de entrada de texto por linha (Copy component) */}
        <h1 className="hero-giant-title">
          <Copy animateOnScroll={false} delay={0.15}>
            <span className="title-line-1">
              {lang === 'pt' ? 'VOLUME É RUÍDO.' : 'VOLUME IS NOISE.'}
            </span>
          </Copy>
          <Copy animateOnScroll={false} delay={0.3}>
            <span className="title-line-2">
              {lang === 'pt' ? 'TALENTO CERTO.' : 'THE RIGHT TALENT.'}
            </span>
          </Copy>
        </h1>

        {/* Espaçador de Layout para manter a posição original exata da Descrição */}
        <div className="hero-3d-logo-spacer" aria-hidden="true" />

        {/* Descrição (Lede) com animação de entrada de texto em máscaras por linha */}
        <Copy animateOnScroll={false} delay={0.45}>
          <p className="hero-description">
            {lang === 'pt' ? (
              <>
                A Vervana conecta startups americanas em crescimento a <strong>engenheiros de software brasileiros</strong>. Toda busca é conduzida por engenheiros — você recebe pessoas que foram <strong>de fato avaliadas</strong>, não uma pilha de currículos.
              </>
            ) : (
              <>
                Vervana connects scaling US startups with <strong>Brazilian software engineers</strong>. Every search is led by engineers — you receive candidates who were <strong>actually evaluated</strong>, not a pile of résumés.
              </>
            )}
          </p>
        </Copy>

        {/* Botões de CTA da Hero (Start a Search & See How It Works) */}
        <div className="hero-cta-group">
          <ButtonWithIcon href="#hire" variant="neon">
            {lang === 'pt' ? 'Iniciar Busca' : 'Start a Search'}
          </ButtonWithIcon>
          <ButtonWithIcon href="#how-it-works" variant="secondary">
            {lang === 'pt' ? 'Ver Como Funciona' : 'See How It Works'}
          </ButtonWithIcon>
        </div>
      </div>
    </section>
  );
};
