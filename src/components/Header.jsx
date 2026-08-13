import React, { useState, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { LangToggle } from './LangToggle';
import { ButtonWithIcon } from './ui/ButtonWithIcon';

export const Header = () => {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`hd ${scrolled ? 'solid' : ''}`}>
      <div className="hd-in">
        {/* Esquerda: Logo oficial da marca Vervana */}
        <div className="hd-left">
          <a href="/" className="logo">
            <svg viewBox="0 0 220.215 179.149" width="24" height="20" fill="currentColor">
              <path fillRule="nonzero" d="M36.352 65.566 L132.504 116.859 L96.695 65.566 L220.215 0 L145.148 179.148 L0 65.773 L220.215 0 Z"/>
            </svg>
            <span>Vervana</span>
          </a>
        </div>

        {/* Centro Absoluto: Seletor de Idioma [ English | Português ] */}
        <div className="hd-center">
          <LangToggle />
        </div>

        {/* Direita: Links de Navegação e CTA */}
        <div className="hd-right">
          <nav className="nav">
            <a href="#startups" className="active">
              <span>{t('nav1')}</span>
            </a>
            <a href="#careers">{t('nav2')}</a>
            <a href="#about">{t('nav3')}</a>
            <a href="#blog">{t('nav4')}</a>
          </nav>

          {/* Botão CTA "Start Hiring" na Navbar */}
          <ButtonWithIcon href="#hire" variant="primary">
            {t('cta_header')}
          </ButtonWithIcon>
        </div>
      </div>
    </header>
  );
};
