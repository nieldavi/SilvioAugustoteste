# CSA — Direção visual e design system

Objetivo: interface educacional moderna, sofisticada e orientada à conversão pelo WhatsApp. Inspirar-se nos materiais do CSA, sem reproduzir literalmente os banners. As especificações abaixo são propostas de design, não um manual oficial de marca.

## 1. Tokens de design
Centralizar em css/variables.css.

| Variável | Valor | Uso |
|---|---|---|
| --color-primary | #0D1945 | Header, hero, títulos, rodapé |
| --color-deep | #080B45 | Fundo escuro complementar |
| --color-blue | #1018A8 | Detalhes gráficos |
| --color-accent | #F58634 | CTA principal, destaques |
| --color-promo | #FFCC29 | Promoção e chamadas pontuais |
| --color-white | #FFFFFF | Fundo e texto sobre azul |
| --color-surface | #F5F7FA | Seções alternadas |
| --color-text | #242424 | Texto principal |
| --color-muted | #64748B | Texto secundário (validar contraste) |
| --color-border | #DCE2EB | Bordas e divisores |
| --color-whatsapp | #25D366 | Identificação do canal WhatsApp |

Usar texto azul-marinho/grafite sobre laranja ou amarelo. Evitar texto branco pequeno sobre laranja e amarelo, ou texto laranja pequeno sobre fundo branco. Ajustar cores para contraste WCAG AA (4,5:1 para texto comum; 3:1 para texto grande e componentes relevantes).

## 2. Tipografia
- Oswald, 600–700: H1 de impacto e indicadores numéricos.
- Montserrat, 600–700: títulos de seções e cards.
- Inter, 400–600: textos, navegação e botões.
- Fallback: system-ui, sans-serif.
- Carregar somente pesos utilizados; display=swap. Preferir arquivos locais quando disponíveis; evitar dependências adicionais desnecessárias.

| Elemento | Tamanho sugerido | Entrelinha |
|---|---|---|
| H1 | clamp(2.25rem, 5vw, 4rem) | 1.1 |
| H2 | clamp(1.75rem, 3.5vw, 2.75rem) | 1.2 |
| H3 | 1.25rem–1.5rem | 1.3 |
| Corpo | 1rem–1.125rem | 1.6 |
| Auxiliar | 0.875rem | 1.5 |

Evitar parágrafos em caixa alta; limitar largura de leitura a aproximadamente 65ch.

## 3. Espaçamento e grid
- Escala em px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Preferir rem na implementação.
- Container: max-width 1200px; margem horizontal automática; padding lateral 16px no mobile, 24–32px em telas maiores.
- Seções: padding vertical de 48–64px no mobile e 72–96px no desktop.
- Grid: gap 16–24px; cards com alturas equilibradas e CTA alinhado ao final.
- Raios: 8px para botões, 12px para cards, 16px para blocos de destaque.
- Sombras discretas; bordas leves; evitar excesso de elementos arredondados.

## 4. Composição da página
| Seção | Direção visual |
|---|---|
| Barra promocional | Amarelo com texto azul-marinho, compacta; respeitar vigência. |
| Header | Azul-marinho, logotipo original, navegação clara, CTA laranja; sticky opcional. |
| Hero | Fundo azul-marinho, texto branco e destaque laranja; duas colunas no desktop, uma no mobile; foto real, formas geométricas discretas. |
| Indicadores | Faixa clara, números grandes e rótulos curtos. |
| Cursos | Fundo branco, duas categorias, cards com ícone ou imagem complementar; não obrigar uso de todos os banners. |
| Serviços | Fundo cinza-claro, grade de quatro cards. |
| Professor | Foto real e texto biográfico; credenciais em lista, sem datas inventadas. |
| Metodologia | Grade de pilares, ícones consistentes e texto curto. |
| Diferenciais | Composição distinta da metodologia; pode integrar para evitar redundância. |
| Promoção | Fundo escuro, 20% em amarelo, CTA laranja, regras legíveis em HTML. |
| FAQ | Fundo claro, largura de leitura limitada, acordeão com separadores. |
| CTA final | Fundo azul-marinho ou laranja com contraste adequado; mensagem curta. |
| Contato | Endereço e canais claros; botão de mapa em vez de embed por padrão. |
| Footer | Azul profundo, logo e links, sem elementos vazios. |

## 5. Componentes
- Botão primário: laranja, texto azul-marinho, peso 600, altura mínima sugerida 44px; hover e foco visíveis.
- Botão secundário: contorno e contraste adequados ao fundo; mesma hierarquia de espaçamento.
- Card: fundo branco, borda suave, título, descrição e CTA; ícones SVG/Lucide com tamanho 24–32px e traço uniforme.
- Indicadores: números em Oswald e rótulos legíveis; não animar números de forma enganosa.
- FAQ: preferir details/summary nativos; indicação clara de expansão e foco.
- Menu móvel: botão acessível, aria-expanded, navegação por teclado, fechamento após seleção e Escape.
- WhatsApp flutuante: área de toque mínima sugerida 44px; afastamento de bordas e safe-area; não cobrir conteúdo ou CTAs.
- Foco: contorno visível de 2–3px, com offset; adaptar cor ao fundo.

## 6. Responsividade
Mobile First. Breakpoints são referências, não dimensões fixas.
- 320–479px: uma coluna, CTAs empilhados quando necessário, menu móvel.
- 480–767px: uma ou duas colunas conforme espaço e legibilidade.
- 768–1023px: duas colunas nos cards; hero em duas colunas somente se couber.
- A partir de 1024px: hero em duas colunas; cursos em até três colunas; serviços em até quatro.
- Testar também 1280 e 1440px. Evitar overflow, imagens cortadas inadequadamente e alturas fixas em blocos de texto.

## 7. Imagens e marca
Consultar IMAGENS.md para caminhos e finalidade. Preservar proporções do logo e fotos, sem reconstruir a marca. O logo disponível tem fundo azul; usar superfície compatível. Não utilizar banners completos como substitutos de texto HTML. Não cortar rostos nem textos de peças que precisem ser lidas. Usar object-fit: contain para banners e cover apenas quando o enquadramento da foto permanecer adequado.

## 8. Movimento e desempenho
Transições de 150–250ms em hover/foco; entradas opcionais de 250–400ms com opacity/transform. Respeitar prefers-reduced-motion. Conteúdo visível mesmo sem JS. Evitar carrosséis automáticos, parallax, efeitos 3D e animações contínuas. Imagem principal prioritária; lazy loading nas demais. Não carregar imagens que não serão exibidas.

## 9. Critérios de revisão
- Hierarquia visual clara e CTA identificável na primeira dobra.
- Consistência de tipografia, cores, espaçamento e componentes.
- Contraste, navegação por teclado e alvos de toque verificados.
- Sem aparência de panfleto digital: textos reais em HTML, composição limpa e imagens estratégicas.
- Sem dependências ou efeitos fora do escopo. Consultar REQUISITOS.md para testes e metas técnicas.
