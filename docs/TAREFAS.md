# CSA — Planejamento e progresso

Legenda: [ ] pendente · [~] em andamento · [x] concluída

## Arquitetura (decisões)
- Site estático de página única: `index.html` + CSS/JS separados, sem build, sem dependências.
- CSS em camadas (ordem de carga): `variables` → `reset` → `components` → `style` → `responsive`. BEM, Mobile First (media queries `min-width`).
- JS como ES modules (`type="module"`, deferido por padrão), orquestrados por `main.js`:
  - `config.js`: única fonte editável (número, mensagens, campanha, datas/status).
  - `whatsapp.js`: gera links `wa.me` com `encodeURIComponent`; HTML mantém `href` válido como fallback sem JS.
  - `promotion.js`: decide o estado da campanha (futura/ativa/encerrada) por data em America/Fortaleza; só apresentação (RN05).
  - `navigation.js`: menu móvel, âncoras, FAQ acessível. `animations.js`: revelações com `prefers-reduced-motion`.
- Conteúdo essencial fica no HTML (funciona sem JS). Campanha oculta por padrão no HTML e habilitada por JS apenas na janela válida.
- Sem JS: nenhuma oferta aparece como ativa (RN05).
- Hospedagem estática (Vercel sugerida).
- Ambiente de desenvolvimento em Docker: contêiner `nginx:alpine` servindo o diretório do projeto por volume (sem build, sem Node). Produção continua estática; Docker é só ferramenta local.

## Estrutura criada
`css/`, `js/`, `assets/images/`, `assets/icons/` (vazios, com `.gitkeep` nos assets). Arquivos só serão criados quando implementados.

## Fases
### 0. Preparação
- [x] Análise de PROJETO.md e REQUISITOS.md
- [x] Arquitetura e estrutura de diretórios
- [x] Conferir CONTEUDO.md e IMAGENS.md (DESIGN.md pendente, necessário para o CSS)
- [x] Imagens renomeadas conforme IMAGENS.md em `assets/images/` (originais copiados para `../CSA-imagens-originais/`). A foto do professor é `.jpeg`, não `.webp`.
- [ ] Decidir localização dos docs (estão na raiz; CLAUDE.md aponta para `docs/`)
- [x] `.gitignore` e `README.md` · [x] `git init` (branch main, sem commits)
- [x] Docker: `docker-compose.yml` (nginx:alpine, volume do projeto, porta 8080, sem cache) e `.dockerignore`; documentar `docker compose up` no README

### 1. Fundação
- [x] `variables.css` (paleta, fontes locais Oswald/Montserrat/Inter em `assets/fonts/`, espaçamentos, raios, sombras), `reset.css`
- [x] `components.css`: container, botões (primary/secondary/outline), card e grade, indicadores, FAQ, barra e bloco de campanha, CTA final, WhatsApp flutuante, botão de menu, skip-link. Contraste conferido: `--color-muted` falha sobre `--color-surface` (4,43:1), então usa-se `--color-muted-strong`. Laranja só como fundo, nunca texto sobre branco.
- [x] HTML: `<link>` dos 3 CSS e preload de fontes; grade de serviços com `card-grid--quad`.
- [x] `style.css` (header sticky, hero com indicadores sobrepostos, professor, diferenciais, campanha, contato, rodapé) e `responsive.css` (480/768/1024/1280). Conferido por captura em 320, 375 e 1280 px: sem overflow horizontal.
- Contrato com o JS: o script deve adicionar a classe `js` em `<html>` e alternar `is-open` em `.main-nav`; sem JS o menu fica visível. O logo é recortado por `object-fit: cover` (margens do arquivo), sem distorção.
- [x] Revisão de responsividade em 320, 375, 768, 1024 e 1440 px (`tests/resp.html`: sem overflow horizontal e alvos ≥44px nas 5 larguras). Correções: grade de 4 cards só a partir de 1200px (2 colunas antes), "on-line" sem quebra no indicador, rodapé em 2 colunas de links no mobile/tablet, foto do professor alinhada ao topo no tablet, espaçamento do bloco de diferenciais.
- Pendente: foco por teclado e contraste real no navegador; o botão flutuante do WhatsApp sobrepõe texto durante a rolagem em telas estreitas (inerente a elemento fixo).
- [x] `index.html` semântico completo (sem CSS/JS): meta/SEO/OG, JSON-LD, link de salto, um H1, todas as seções, 7 cursos, 4 serviços, FAQ com `details`, links `wa.me` estáticos. Campanha, barra e botão de menu com `hidden` até o JS (RN05). Depoimentos: sem seção (RF16).
- [ ] `config.js` (RF17) e `whatsapp.js` (RF15)

### 2. Seções (HTML concluído; CSS pendente, mobile first)
Pendências no HTML: `<link>` de CSS e `<script>` de JS, favicon, og:image/canonical (domínio), ícones dos cards. A mesma foto aparece no hero e na seção do professor.
- [ ] Header e menu móvel (RF01, RF02)
- [ ] Hero e indicadores (RF03, RF04)
- [ ] Cursos (7) e serviços (4) com CTAs individuais (RF05, RF06)
- [ ] Professor (RF07), metodologia (RF08)
- [ ] Campanha: barra + seção (RF09) e `promotion.js` (RN01–RN05)
- [ ] FAQ (RF10), CTA final (RF11), contato (RF12), rodapé (RF13)
- [ ] WhatsApp flutuante (RF14)
- [ ] Depoimentos: estrutura preparada e oculta (RF16)

### 2b. JavaScript (concluído)
- [x] `config.js` (número, mensagens, campanha), `whatsapp.js` (regera `href` de `a[data-wa]`), `navigation.js` (menu móvel + FAQ de um item aberto por vez), `promotion.js` (futura/ativa/encerrada/desativada; reavalia na virada de estado), `animations.js` (revelação ao rolar, desligada com movimento reduzido), `main.js` (ano do rodapé em America/Fortaleza; módulos isolados por try/catch).
- [x] HTML: `<script>` inline mínimo que adiciona `.js` em `<html>` (evita salto de layout) e `<script type="module" src="js/main.js">`.
- [x] Testes: `node tests/unit.mjs` (12 cenários de campanha, incluindo 04/12, 05/12 00:00, 23/12 23:59:59.999, 24/12 00:00 e equivalentes em UTC; mensagens WhatsApp) e `http://localhost:8080/tests/dom.html` (17/17: WhatsApp, 11 ofertas únicas, campanha nos 4 marcos, menu, FAQ). Estado real em 03/12/2026: "futura", conferido no navegador.
- [x] Ajuste de layout: seção da campanha visível absorve a sobreposição dos indicadores.
- Observação: a revelação ao rolar deixa invisível o conteúdo ainda não rolado (capturas de tela altas não o mostram). Sem JS ou com movimento reduzido, tudo é visível.
- Pendente: teste manual de toque/teclado em dispositivo real; `tests/` não deve ir para a publicação final (decidir no deploy).

### 4a. Revisão de SEO e acessibilidade (concluída em 03/12/2026)
- Resultados reais (Lighthouse 12, Chrome headless, servidor local Docker, antes → depois): mobile Performance 93 → 97, Accessibility 100, Best Practices 96 → 100, SEO 100; desktop Performance 99, Accessibility 100, Best Practices 96 → 100, SEO 100. LCP mobile 3,1 s → 2,5 s (simulado). Axe-core 4 (WCAG 2.x A/AA + boas práticas): 1 violação inicial (botão do WhatsApp fora de landmark), corrigida; 0 violações em 375 px após a correção.
- Verificado por script: IDs únicos, âncoras e `aria-*` válidos, todas as imagens com `alt`, um único H1, hierarquia H1→H2→H3→H4 coerente, JSON-LD válido, title 58 e description 149 caracteres.
- Correções: botão flutuante em `<aside>` rotulado; header fixo só com JS ou ≥1024px (sem JS no mobile o menu aberto cobria a tela); foto do hero com `alt=""` (mesma foto descrita na seção do professor); `robots.txt`; favicon e apple-touch-icon derivados do logo original (recorte, sem redesenho); logo recortado em WebP (71 KB → 8 KB) e foto do professor em WebP (59 KB → 25 KB). Originais mantidos.
- Pendências: `og:image`, `og:url`, canonical e `sitemap.xml` (domínio); contraste sobre gradientes do hero conferido só por cálculo (axe marca "incompleto"); CSS dividido em 5 arquivos é render-blocking (ganho estimado ≤330 ms, consolidar no deploy); CSS sem minificação; compressão de texto depende do servidor de produção (Vercel já comprime); CLS desktop 0,041 (troca de fonte); teste com leitor de tela real não realizado; documentos de privacidade não aplicáveis ao site atual (sem coleta), a confirmar com o CSA.

### 5a. Conferência final contra REQUISITOS.md (03/12/2026)
- Executados: `node tests/unit.mjs` (OK, 12 cenários + mensagens); `tests/dom.html` no Chrome headless (17/17); verificação de links locais (nenhum ausente), 22 links `target=_blank` com `noopener`, 19 links WhatsApp com número correto. Lighthouse/axe: ver 4a.
- Lacunas encontradas e corrigidas: `.gitignore` e `README.md` ausentes (criados). Nenhum defeito de código comprovado; nada mais alterado.
- Pendências: domínio (canonical, og:url, og:image, sitemap); leitor de tela e dispositivos reais; contraste sobre gradientes só por cálculo; CSS render-blocking/sem minificar; excluir `tests/` e arquivos de dev na publicação; `git init` não feito; biografia e privacidade a confirmar com o CSA; imagens não usadas; dados duplicados HTML/config.js.

- Botão flutuante do WhatsApp: abaixo de 768px vira círculo compacto de 52px (só ícone SVG; rótulo permanece acessível via `aria-label`), a partir de 768px mantém o formato com texto. Rodapé já reserva espaço inferior. Conferido por captura em 500px e 1280px. Por ser fixo, ainda pode cobrir parte do conteúdo durante a rolagem, mas ocupa área mínima.

- Contato: mapa do Google Maps incorporado (`iframe` sem chave de API, `loading="lazy"`, título descritivo) ao lado do card de contato. Botão "Como chegar" removido a pedido (o mapa o substitui; RF12 pedia link de pesquisa no Maps, atendido agora pelo próprio mapa incorporado). Decisão do usuário (DESIGN.md previa só botão). Impacto RNF09: o iframe carrega recursos do Google (pode definir cookies) apenas ao se aproximar da seção. Renderização do mapa não conferida visualmente (capturas headless falharam).

- Contato: a partir de 1024px, card de contato e mapa ficam lado a lado em duas colunas de mesma altura; abaixo disso empilham. Seção passou a usar `.container` (largura total) em vez de `--narrow`.

### 3. Imagens e recursos
- [ ] Otimizar imagens (WebP, dimensões, lazy loading, prioridade no hero)
- [ ] Favicon, ícones SVG, fontes com `display=swap`

### 4. Refinamento
- [ ] Microinterações e movimento reduzido (RF18)
- [ ] SEO: JSON-LD, `robots.txt`; canonical/sitemap após domínio
- [ ] Acessibilidade WCAG 2.2 AA (RNF03)

### 5. Validação e entrega
- [ ] Campanha simulada: 04/12, 05/12, 23/12 e 24/12/2026 (limites de horário)
- [ ] Responsividade (320–1440 px), teclado, contraste, sem JS, console, links
- [ ] Lighthouse (registrar valores reais)
- [x] README (execução local, publicação, configuração da campanha, pendências)
- [ ] Publicação estática

## Impedimentos e riscos técnicos
1. **Prazo da campanha**: hoje é 03/12/2026; ativa em 05/12 e encerra em 24/12. Priorizar RF09/promotion.js e a publicação cedo.
2. **ES modules e `file://`**: resolvido pelo Docker (nginx serve por HTTP); ES modules mantidos. Cuidado: usar `file://` direto quebra os módulos.
12. **Docker no Windows/OneDrive**: volumes em pasta sincronizada pelo OneDrive podem ter lentidão ou arquivos bloqueados; nginx deve usar cache desativado e, se o live-reload for necessário, considerar um servidor com recarga automática. Testar em HTTP local não substitui teste no host real (Vercel).
3. **Relógio do dispositivo** (RN05): data incorreta pode exibir/ocultar promoção indevidamente; mitigar com aviso "sujeito a confirmação pelo CSA". Site estático não tem hora do servidor confiável.
4. **Fuso**: usar ISO com `-03:00` (Fortaleza sem horário de verão) e não depender do fuso do navegador.
5. **Sem JS**: campanha oculta por padrão; cuidar para a barra não causar salto de layout ao aparecer.
6. **Dados duplicados** (número, mensagens) entre HTML e `config.js`: documentar e atualizar em conjunto.
7. **Recursos externos** (Google Fonts, Lucide): impacto em privacidade/desempenho (RNF09); preferir fontes auto-hospedadas e SVG locais.
8. **Ativos ausentes**: logo transparente/vetorial, fotos e títulos dos livros pendentes; omitir o que faltar, sem inventar.
9. **Conteúdo sensível**: títulos acadêmicos sem verificação; não afirmar reconhecimento/equivalência.
10. **Canonical/sitemap** dependem de domínio ainda indefinido.
11. **Localização dos docs**: arquivos na raiz, CLAUDE.md referencia `docs/`.
