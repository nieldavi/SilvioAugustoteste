# CSA — Curso Sílvio Augusto (landing page)

Site estático de página única (HTML5, CSS3 e JavaScript Vanilla com ES modules). Sem build, sem dependências, sem back-end. Objetivo: conversão pelo WhatsApp.

## Executar localmente
ES modules exigem HTTP (não abra `index.html` direto por `file://`).

```bash
docker compose up -d      # http://localhost:8080
docker compose down       # encerrar
```
O contêiner `csa-web` (nginx:alpine) serve a pasta do projeto somente leitura, sem cache; basta recarregar o navegador após editar. Alternativa sem Docker: qualquer servidor estático (ex.: `npx serve .`).

## Estrutura
- `index.html` — conteúdo semântico completo (funciona sem JS).
- `css/` — `variables` → `reset` → `components` → `style` → `responsive` (Mobile First, BEM).
- `js/` — `config.js` (dados editáveis), `whatsapp.js`, `navigation.js` (menu e FAQ), `promotion.js` (campanha), `animations.js`, `main.js`.
- `assets/` — `images/`, `icons/`, `fonts/` (locais). `docs/` — documentação do projeto. `tests/` — testes (não publicar).

## Configurar a campanha e o WhatsApp
Edite `js/config.js` (número, mensagens, `enabled`, `percent`, `year`, `start`, `end`). Datas em America/Fortaleza (`-03:00`): início inclusivo, fim exclusivo. Estados: futura (antes de 05/12/2026), ativa (05/12 a 23/12/2026), encerrada (a partir de 24/12/2026). O JS controla só a apresentação; sem JS nenhuma oferta aparece como ativa. A elegibilidade comercial é confirmada pelo CSA.

**Dados duplicados:** número do WhatsApp, percentual, datas e textos da campanha também estão no `index.html` (links de fallback sem JS e textos visíveis). Ao alterar `config.js`, atualize o HTML em conjunto.

## Testes
- Lógica da campanha e mensagens: `node tests/unit.mjs`
- Navegador (com o Docker ativo): abrir `http://localhost:8080/tests/dom.html` (WhatsApp, 11 ofertas, campanha em 04/12, 05/12, 23/12 e 24/12, menu, FAQ) e `tests/resp.html` (overflow e alvos de toque em 320–1440 px).

## Publicação estática (ex.: Vercel)
Publique a raiz como site estático, **excluindo** `tests/`, `docs/`, `docker-compose.yml`, `nginx.dev.conf`, `.dockerignore` e `README.md`. Depois de definir o domínio, adicione em `index.html` `canonical`, `og:url` e `og:image`, e crie `sitemap.xml` (referenciando-o em `robots.txt`). No deploy, considere consolidar/minificar o CSS.

## Pendências
Ver `docs/TAREFAS.md` (domínio/og:image/sitemap, teste com leitor de tela e dispositivos reais, conferência da biografia e de documentos de privacidade com o CSA, imagens não utilizadas em `assets/images/`).
