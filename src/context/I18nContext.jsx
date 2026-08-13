import React, { createContext, useContext, useState, useEffect } from 'react';

const dictionary = {
  en: {
    skip: "Skip to content",
    nav1: "For Startups",
    nav2: "Careers",
    nav3: "About",
    nav4: "Blog",
    cta_header: "Start Hiring",
    headline: "Volume is noise. What you need is one right person.",
    lede: "Vervana connects scaling US startups with Brazilian software engineers. Every search is led by engineers — you receive candidates who were actually evaluated, not a pile of résumés.",
    cta1: "Start a Search",
    cta2: "See How It Works",
    micro: "You pay on delivery. Replacement is free.",
    award1: "Rated 5.0 on Clutch",
    award2: "10x awarded by Awwwards",
    award3: "Awarded by Webaward"
  },
  pt: {
    skip: "Pular para o conteúdo",
    nav1: "Para Startups",
    nav2: "Carreiras",
    nav3: "Sobre",
    nav4: "Blog",
    cta_header: "Começar a Contratar",
    headline: "Volume é ruído. O que você precisa é da pessoa certa.",
    lede: "A Vervana conecta startups americanas em crescimento a engenheiros de software brasileiros. Toda busca é conduzida por engenheiros — você recebe pessoas que foram de fato avaliadas, não uma pilha de currículos.",
    cta1: "Iniciar Busca",
    cta2: "Ver Como Funciona",
    micro: "Você paga na entrega. Reposição é gratuita.",
    award1: "Nota 5.0 no Clutch",
    award2: "10x premiado no Awwwards",
    award3: "Reconhecido pelo Webaward"
  }
};

export const LOCALES = [
  { code: "en", short: "EN", flag: "🇺🇸", name: "English", region: "United States", terms: "english united states usa america ingles estados unidos" },
  { code: "pt", short: "PT", flag: "🇧🇷", name: "Português", region: "Brasil", terms: "portugues portuguese brasil brazil br pt-br" }
];

const I18nContext = createContext();

export const I18nProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const t = (key) => {
    return dictionary[lang]?.[key] || dictionary['en']?.[key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t, LOCALES }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
