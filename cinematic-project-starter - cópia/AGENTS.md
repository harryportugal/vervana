# Instruções do projeto para o Codex

## Objetivo

Construir uma experiência web distinta, coerente, acessível, responsiva e performática. Qualidade cinematográfica é um padrão de craft, não permissão para copiar referências ou empilhar efeitos.

## Skill principal

Use `$cinematic-web-director` para direção, construção, auditoria e revisão de páginas expressivas. Leia apenas os documentos relevantes à fase atual, começando por `docs/00-PROJECT-CONTEXT.md`.

## Antes de editar

1. Determine se o trabalho é greenfield, redesign, evolução ou auditoria.
2. Em projeto existente, inspecione stack, rotas, componentes, assets, conteúdo e convenções.
3. Execute e veja a página antes de redesenhar quando possível.
4. Preserve fluxos, conteúdo verdadeiro, analytics, SEO e componentes válidos.
5. Consulte `docs/11-DECISION-LOG.md` para não reabrir decisões resolvidas sem evidência nova.
6. Não implemente uma direção ainda marcada como `PENDENTE DE APROVAÇÃO`.

## Fonte de verdade

| Assunto | Documento |
|---|---|
| Negócio, público e escopo | `docs/00-PROJECT-CONTEXT.md` |
| Tese e direção visual | `docs/01-CREATIVE-DIRECTION.md` |
| Uso de referências | `docs/02-REFERENCE-SYNTHESIS.md` |
| Tokens e componentes | `docs/03-DESIGN-SYSTEM.md` |
| Copy e mensagens | `docs/04-CONTENT-COPY.md` |
| Mídia e assets | `docs/05-ASSET-PLAN.md` |
| Seções e narrativa | `docs/06-EXPERIENCE-STORYBOARD.md` |
| Animações | `docs/07-MOTION-SYSTEM.md` |
| Responsividade | `docs/08-RESPONSIVE-MOBILE.md` |
| Performance e acessibilidade | `docs/09-PERFORMANCE-ACCESSIBILITY.md` |
| QA e release | `docs/10-QA-RELEASE.md` |
| Decisões aprovadas | `docs/11-DECISION-LOG.md` |

Quando documentos e implementação divergirem, reporte a divergência. Não atualize silenciosamente um para justificar o outro.

## Ordem de construção

1. Estrutura semântica e conversão.
2. Direção de arte estática.
3. Composição responsiva.
4. Mecanismo cinematográfico dominante.
5. Microinterações funcionais.
6. Performance e acessibilidade.
7. Auditoria e pacote coeso de correções.

## Regras criativas

- Comece pela transformação do visitante e pelo ponto de vista da marca.
- Extraia princípios das referências; não copie composição, copy, assets ou motion signature.
- Escolha um mecanismo cinematográfico dominante.
- Não repita a mesma seção centralizada por toda a página.
- Não use bento, glass, gradiente roxo, pills ou custom cursor por reflexo.
- Não invente clientes, métricas, depoimentos ou atributos de produto.
- Tipografia deve ser escolhida por caráter, legibilidade, idioma, licença e custo — não por moda ou proibição arbitrária.
- Copy evocativa pode abrir; copy de suporte precisa orientar.

## Regras de movimento

- CSS/WAAPI: feedback e motion simples.
- Motion: estado, presença, gesto e layout em React.
- GSAP/ScrollTrigger: timeline, scrub, pin e scrollytelling.
- Three.js/R3F: quando a compreensão espacial justifica WebGL.
- Não use duas tecnologias para controlar a mesma propriedade.
- Não atualize estado React a cada frame.
- Faça cleanup de timelines, listeners, observers, frames e recursos WebGL.
- Respeite touch, coarse pointer, `prefers-reduced-motion` e dados limitados.

## Regras de entrega

- Verifique visualmente em 375px, 768px e 1440px, mais uma largura intermediária e viewport baixo.
- Teste teclado, touch, foco, menu, overlays e movimento reduzido.
- Trate LCP ≤ 2,5s, INP ≤ 200ms e CLS ≤ 0,1 como metas de release quando mensuráveis.
- Execute build, lint e testes existentes em proporção ao risco.
- Registre evidências, limitações e riscos restantes.

