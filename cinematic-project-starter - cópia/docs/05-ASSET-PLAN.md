# 05 — Plano de assets

## Inventário

| ID | Asset | Função narrativa | Status | Desktop | Mobile | Fallback | Prioridade |
|---|---|---|---|---|---|---|---|
| A01 | Hero | Hook | Planejar | A DEFINIR | A DEFINIR | A DEFINIR | Alta |

Status sugeridos: `existente | produzir | gerar | licenciar | otimizar | aprovado`.

## Brief de imagem

- **ID/Seção:** A DEFINIR
- **Assunto:** A DEFINIR
- **Ação:** A DEFINIR
- **Ambiente:** A DEFINIR
- **Função na narrativa:** A DEFINIR
- **Composição:** A DEFINIR
- **Foco e área negativa para copy:** A DEFINIR
- **Ângulo/lente/profundidade:** A DEFINIR
- **Iluminação:** A DEFINIR
- **Materiais/texturas:** A DEFINIR
- **Paleta/color grade:** A DEFINIR
- **Crop desktop:** A DEFINIR
- **Crop mobile:** A DEFINIR
- **Formato/export:** A DEFINIR
- **Alt text ou papel decorativo:** A DEFINIR
- **Exclusões:** texto, logos, marca d’água e A DEFINIR

## Brief de vídeo

- **ID/Seção:** A DEFINIR
- **Por que vídeo é superior a still:** A DEFINIR
- **Duração/loop:** A DEFINIR
- **Movimento:** A DEFINIR
- **Primeiro frame/poster:** A DEFINIR
- **Área segura para copy:** A DEFINIR
- **Autoplay:** `não | mudo e playsinline`
- **Preload:** A DEFINIR
- **Encodes:** A DEFINIR
- **Fallback mobile:** A DEFINIR
- **Fallback reduced-motion/data:** A DEFINIR
- **Comportamento offscreen/tab oculta:** pausar

## Brief de 3D

- **ID/Seção:** A DEFINIR
- **Valor espacial real:** A DEFINIR
- **Interação necessária:** A DEFINIR
- **Modelo/formato:** A DEFINIR
- **Polígonos/draw calls estimados:** A DEFINIR
- **Texturas:** A DEFINIR
- **DPR:** A DEFINIR
- **Render loop:** `always | demand`
- **Carregamento:** A DEFINIR
- **Fallback estático:** A DEFINIR
- **Alternativa semântica/controles:** A DEFINIR

## Orçamento

Defina limites com base no contexto real, não em números universais.

| Categoria | Orçamento | Estratégia |
|---|---:|---|
| Imagem crítica/LCP | A DEFINIR | preload/prioridade intencional |
| Imagens não críticas | A DEFINIR | responsivas e lazy |
| Vídeo | A DEFINIR | poster + encodes |
| 3D | A DEFINIR | lazy + compressão |
| Fontes | A DEFINIR | subset + pesos limitados |

## Aprovação

- [ ] O asset comunica algo que CSS e copy não comunicam melhor.
- [ ] Foco e negative space foram planejados.
- [ ] Desktop e mobile possuem crops próprios.
- [ ] Há fallback para vídeo/3D.
- [ ] Dimensões/aspect ratio evitam layout shift.
- [ ] Licença e origem estão registradas.
- [ ] Alt text ou papel decorativo está definido.

