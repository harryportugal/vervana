# Cinematic Project Starter

Base reutilizável para iniciar sites expressivos, cinematográficos e tecnicamente sólidos com o Codex.

O kit transforma decisões que normalmente ficam perdidas na conversa em documentação durável. Ele deve ser copiado para a raiz de cada novo projeto e preenchido progressivamente — não é necessário completar tudo antes de começar.

## Como iniciar

1. Copie esta pasta para o novo projeto.
2. Abra o projeto no Codex.
3. Preencha primeiro:
   - [`docs/00-PROJECT-CONTEXT.md`](docs/00-PROJECT-CONTEXT.md)
   - [`docs/01-CREATIVE-DIRECTION.md`](docs/01-CREATIVE-DIRECTION.md)
   - [`docs/02-REFERENCE-SYNTHESIS.md`](docs/02-REFERENCE-SYNTHESIS.md)
4. Coloque referências e assets nas pastas de `assets/`.
5. Inicie uma tarefa com:

> Use `$cinematic-web-director`. Leia `AGENTS.md` e os documentos de contexto do projeto. Antes de implementar, identifique lacunas materiais, proponha a direção necessária e atualize a documentação aprovada.

## Ordem recomendada

| Fase | Documento | Resultado |
|---|---|---|
| Descoberta | `00-PROJECT-CONTEXT.md` | Verdade do negócio, público, objetivo e restrições |
| Direção | `01-CREATIVE-DIRECTION.md` | Tese visual e contrato criativo |
| Referências | `02-REFERENCE-SYNTHESIS.md` | Princípios extraídos sem cópia |
| Sistema | `03-DESIGN-SYSTEM.md` | Tokens, tipografia, cor, grid e componentes |
| Conteúdo | `04-CONTENT-COPY.md` | Arquitetura de mensagem e copy real |
| Assets | `05-ASSET-PLAN.md` | Imagens, vídeos, 3D, crops e fallbacks |
| Experiência | `06-EXPERIENCE-STORYBOARD.md` | Narrativa seção por seção |
| Movimento | `07-MOTION-SYSTEM.md` | Gramática, ownership e coreografia |
| Mobile | `08-RESPONSIVE-MOBILE.md` | Recomposição por viewport e input |
| Qualidade | `09-PERFORMANCE-ACCESSIBILITY.md` | Orçamentos e progressive enhancement |
| Entrega | `10-QA-RELEASE.md` | Auditoria visual e técnica |
| Histórico | `11-DECISION-LOG.md` | Decisões, motivos e consequências |
| Execução | `12-BUILD-PROMPT.md` | Prompt consolidado de implementação |

## Regras de uso

- Marque itens desconhecidos como `A DEFINIR`; não invente.
- Registre decisões aprovadas e descarte alternativas conscientemente.
- Atualize os documentos quando a direção mudar.
- Não transforme heurísticas em regras universais.
- A composição estática deve funcionar antes das animações.
- Mobile é uma nova composição, não uma redução do desktop.
- Um mecanismo cinematográfico deve dominar; os demais ficam subordinados.
- O conteúdo e o CTA precisam funcionar sem vídeo, WebGL, hover ou motion complexo.

## Estrutura

```text
cinematic-project-starter/
├── AGENTS.md
├── README.md
├── START-HERE.md
├── assets/
│   ├── references/
│   ├── images/
│   ├── video/
│   └── 3d/
└── docs/
    ├── 00-PROJECT-CONTEXT.md
    ├── 01-CREATIVE-DIRECTION.md
    ├── 02-REFERENCE-SYNTHESIS.md
    ├── 03-DESIGN-SYSTEM.md
    ├── 04-CONTENT-COPY.md
    ├── 05-ASSET-PLAN.md
    ├── 06-EXPERIENCE-STORYBOARD.md
    ├── 07-MOTION-SYSTEM.md
    ├── 08-RESPONSIVE-MOBILE.md
    ├── 09-PERFORMANCE-ACCESSIBILITY.md
    ├── 10-QA-RELEASE.md
    ├── 11-DECISION-LOG.md
    └── 12-BUILD-PROMPT.md
```

