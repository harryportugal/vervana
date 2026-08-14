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
    award3: "Awarded by Webaward",

    // Stacked Cards Section
    stacked_eyebrow: "ENGINEERS SELECTING ENGINEERS",
    stacked_headline: "Exceptional candidates, hand-picked by engineers.",
    stacked_body: "Engineers who understand both code and people. The right match, guaranteed. We look beyond titles, keywords, and rehearsed answers to understand how someone thinks, communicates, and builds.",

    card1_title: "PROBLEM SOLVING",
    card1_desc: "Rigorous technical evaluations conducted by staff-level engineers. We test deep architectural reasoning, algorithmic clarity, and real-world debugging under pressure.",
    card1_tags: ["Deep Logic", "System Architecture", "Algorithmic Rigor", "Debugging"],

    card2_title: "CLEAR COMMUNICATION",
    card2_desc: "Fluent english articulation and asynchronous mastery. We evaluate how engineers explain complex trade-offs, document decisions, and collaborate with US product leaders.",
    card2_tags: ["Fluent English", "Async Mastery", "Technical Writing", "Leadership"],

    card3_title: "REAL OWNERSHIP",
    card3_desc: "Proactive problem-solvers who take full responsibility from initial spec to production deployment. No hand-holding required; candidates who drive momentum.",
    card3_tags: ["End-to-End Delivery", "Autonomy", "Product Mindset", "Production Ready"],

    card4_title: "TECHNICAL JUDGEMENT",
    card4_desc: "Pragmatic engineering choices over trendy hype. Selecting developers who weigh technical debt, maintainability, cost efficiency, and speed-to-market appropriately.",
    card4_tags: ["Pragmatic Stack", "Code Quality", "Scalability", "Trade-off Balance"]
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
    award3: "Reconhecido pelo Webaward",

    // Stacked Cards Section
    stacked_eyebrow: "ENGENHEIROS SELECIONANDO ENGENHEIROS",
    stacked_headline: "Candidatos excepcionais, selecionados a dedo por engenheiros.",
    stacked_body: "Engenheiros que entendem tanto de código quanto de pessoas. O encaixe certo, garantido. Olhamos além de cargos, palavras-chave e respostas ensaiadas para entender como alguém pensa, se comunica e constrói.",

    card1_title: "SOLUÇÃO DE PROBLEMAS",
    card1_desc: "Avaliações técnicas rigorosas conduzidas por engenheiros sêniores. Testamos raciocínio arquitetural profundo, clareza algorítmica e resolução de bugs sob pressão.",
    card1_tags: ["Lógica Profunda", "Arquitetura de Sistemas", "Rigor Algorítmico", "Debugging"],

    card2_title: "COMUNICAÇÃO CLARA",
    card2_desc: "Fluência em inglês e domínio assíncrono. Avaliamos como os engenheiros explicam decisões técnicas complexas, documentam processos e colaboram com líderes de produto dos EUA.",
    card2_tags: ["Inglês Fluente", "Domínio Assíncrono", "Escrita Técnica", "Liderança"],

    card3_title: "SENSO DE DONO",
    card3_desc: "Resolvedores proativos de problemas que assumem responsabilidade total do escopo inicial ao deploy em produção. Profissionais autônomos que geram tração.",
    card3_tags: ["Entrega End-to-End", "Autonomia", "Visão de Produto", "Pronto pra Produção"],

    card4_title: "JULGAMENTO TÉCNICO",
    card4_desc: "Escolhas pragmáticas de engenharia acima de modismos. Selecionamos desenvolvedores que equilibram débitos técnicos, manutenibilidade, eficiência de custos e velocidade.",
    card4_tags: ["Stack Pragmática", "Qualidade de Código", "Escalabilidade", "Equilíbrio de Trade-offs"]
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
