# 03 — Design system

> O sistema deve permitir consistência sem transformar todas as seções no mesmo template.

## Fundamentos

- **Direção associada:** A DEFINIR
- **Tema(s):** `claro | escuro | ambos`
- **Estratégia de tokens:** A DEFINIR
- **Biblioteca de componentes existente:** A DEFINIR

## Tipografia

### Famílias

| Uso | Família | Pesos/eixos | Fallback | Licença | Estratégia de carregamento |
|---|---|---|---|---|---|
| Display | A DEFINIR | A DEFINIR | A DEFINIR | A DEFINIR | A DEFINIR |
| Texto/UI | A DEFINIR | A DEFINIR | A DEFINIR | A DEFINIR | A DEFINIR |

### Escala fluida

| Token | Uso | Min | Fluido | Max | Line-height | Tracking |
|---|---|---:|---|---:|---:|---:|
| `--type-display` | Hero | A DEFINIR | `clamp()` | A DEFINIR | A DEFINIR | A DEFINIR |
| `--type-h1` | H1 interno | A DEFINIR | `clamp()` | A DEFINIR | A DEFINIR | A DEFINIR |
| `--type-h2` | Seções | A DEFINIR | `clamp()` | A DEFINIR | A DEFINIR | A DEFINIR |
| `--type-body` | Leitura | A DEFINIR | `clamp()` | A DEFINIR | A DEFINIR | A DEFINIR |
| `--type-label` | UI/eyebrow | A DEFINIR | — | A DEFINIR | A DEFINIR | A DEFINIR |

### Regras

- Medida de leitura alvo: A DEFINIR.
- Quebras de título autoradas: A DEFINIR.
- Comportamento em idiomas longos: A DEFINIR.
- Fonte não pode depender apenas de tamanho para criar hierarquia.

## Cor

| Token | Valor | Função | Contraste verificado contra |
|---|---|---|---|
| `--color-bg` | A DEFINIR | Fundo principal | A DEFINIR |
| `--color-surface` | A DEFINIR | Superfície | A DEFINIR |
| `--color-text` | A DEFINIR | Texto principal | A DEFINIR |
| `--color-muted` | A DEFINIR | Texto secundário | A DEFINIR |
| `--color-accent` | A DEFINIR | Ação/foco | A DEFINIR |
| `--color-danger` | A DEFINIR | Erro | A DEFINIR |

### Distribuição

- **Base dominante:** A DEFINIR
- **Superfície secundária:** A DEFINIR
- **Acento:** A DEFINIR
- **Mudanças de atmosfera:** A DEFINIR

> 60/30/10 pode orientar, mas não deve substituir julgamento e contraste.

## Espaçamento

| Token | Valor | Uso |
|---|---:|---|
| `--space-1` | A DEFINIR | Microgap |
| `--space-2` | A DEFINIR | Dentro de controles |
| `--space-3` | A DEFINIR | Entre elementos |
| `--space-4` | A DEFINIR | Entre grupos |
| `--space-5` | A DEFINIR | Blocos |
| `--space-section` | `clamp()` | Ritmo vertical |

## Grid e containers

- **Colunas desktop:** A DEFINIR
- **Colunas tablet:** A DEFINIR
- **Colunas mobile:** A DEFINIR
- **Max-width:** A DEFINIR
- **Gutters fluidos:** A DEFINIR
- **Breakouts/full-bleed:** A DEFINIR
- **Regra de alinhamento:** A DEFINIR

## Forma e material

| Token | Valor | Significado |
|---|---|---|
| `--radius-sm` | A DEFINIR | A DEFINIR |
| `--radius-md` | A DEFINIR | A DEFINIR |
| `--radius-lg` | A DEFINIR | A DEFINIR |
| `--border-subtle` | A DEFINIR | A DEFINIR |
| `--shadow-focus` | A DEFINIR | A DEFINIR |
| `--texture` | A DEFINIR | A DEFINIR |

Não use arredondamento, glass ou sombras em tudo. Materiais precisam apoiar o ponto de vista.

## Componentes essenciais

| Componente | Variações | Estados | Responsivo | Observações |
|---|---|---|---|---|
| Button | primary/secondary/text | hover, focus, active, disabled, loading | A DEFINIR | CTA específico |
| Link | inline/nav | hover, focus, visited | A DEFINIR | A DEFINIR |
| Header | transparent/solid | open, scrolled | A DEFINIR | Foco no menu |
| Card | A DEFINIR | hover, focus | A DEFINIR | Evitar cardificação excessiva |
| Form | A DEFINIR | error, success, disabled | A DEFINIR | Labels reais |

## Iconografia

- **Biblioteca ou estilo:** A DEFINIR
- **Stroke/fill:** A DEFINIR
- **Tamanhos:** A DEFINIR
- **Uso decorativo vs. informativo:** A DEFINIR

## Estados de interação

- **Hover:** A DEFINIR
- **Focus-visible:** A DEFINIR
- **Active/pressed:** A DEFINIR
- **Disabled:** A DEFINIR
- **Loading:** A DEFINIR
- **Error/success:** A DEFINIR

## Gates

- [ ] Tokens possuem nomes semânticos.
- [ ] Tipografia foi testada com conteúdo real.
- [ ] Contraste foi validado.
- [ ] Estados de teclado não dependem de hover.
- [ ] Componentes preservam personalidade sem duplicar comportamento.
- [ ] O sistema aceita exceções cinematográficas documentadas.

