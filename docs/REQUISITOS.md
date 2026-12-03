# CSA — Requisitos da landing page

## Escopo e referências
Implementar site estático com HTML5, CSS3 e JavaScript Vanilla. Usar PROJETO.md como fonte dos dados institucionais; consultar CONTEUDO.md, DESIGN.md e IMAGENS.md quando disponíveis e pertinentes. Não depender desses arquivos futuros para iniciar a implementação. Não usar frameworks, back-end, banco de dados, autenticação, checkout ou formulário de cadastro.

## Estrutura e requisitos funcionais
| ID | Requisito | Critério de aceitação |
|---|---|---|
| RF01 | Cabeçalho com logo, navegação e CTA | Âncoras para início, cursos, serviços, professor, metodologia e contato; sem conteúdo encoberto pelo header. |
| RF02 | Menu móvel | Abre e fecha por toque e teclado; estado acessível; links funcionais. |
| RF03 | Hero | Proposta de valor, fotografia real, CTA para cursos e CTA para WhatsApp. Título sugerido: “Domine o português. Transforme seu futuro.” |
| RF04 | Indicadores | Mais de 30 anos de experiência e mais de 1.000 alunos; nunca afirmar 1.000 aprovações. |
| RF05 | Catálogo de cursos | Sete cursos de PROJETO.md com nome, descrição, categoria e CTA individual. |
| RF06 | Serviços | Quatro serviços de PROJETO.md com descrição e CTA individual. |
| RF07 | Sobre o professor | Biografia fiel a PROJETO.md, formação e fotografia real; sem credenciais adicionais. |
| RF08 | Metodologia e diferenciais | Apresentar prática, atendimento personalizado, modalidades, formatos de aula, material didático e certificação, sem inventar detalhes. |
| RF09 | Campanha | Barra e seção promocional condicionadas às regras RN01–RN05. |
| RF10 | FAQ | Perguntas expansíveis e acessíveis sobre modalidades, formatos, material, certificado, duração, valores, restrições gerais, horários, matrícula e localização. Dados ausentes remetem ao WhatsApp. |
| RF11 | CTA final | Encaminhar interessados ao atendimento comercial. |
| RF12 | Contato | Endereço, WhatsApp, Instagram, períodos de atendimento e link de pesquisa do endereço no Google Maps. |
| RF13 | Rodapé | Logo, slogan, navegação, contatos e ano atual; sem links vazios ou dados jurídicos inventados. |
| RF14 | WhatsApp flutuante | Acessível, sem cobrir conteúdo relevante. |
| RF15 | Mensagens contextualizadas | Cada curso, serviço e campanha direciona ao número correto com mensagem pertinente. |
| RF16 | Depoimentos | Preparar possibilidade de inclusão futura; não exibir seção vazia ou depoimentos fictícios. |
| RF17 | Configuração | Centralizar dados editáveis da campanha, número e mensagens; documentar alterações. |
| RF18 | Microinterações | Transições discretas; respeitar movimento reduzido; conteúdo visível mesmo se JS falhar. |

## Regras de negócio
- RN01 — Antes de 05/12/2026: campanha futura, com data de início explícita; CTA não deve sugerir desconto já ativo.
- RN02 — De 05/12/2026 até 23/12/2026 inclusive: campanha ativa, com 20% de desconto na matrícula para 2027 e em todas as mensalidades de 2027. Válida para todos os cursos; não presumir aplicação a serviços.
- RN03 — A partir de 24/12/2026: ocultar barra, seção e CTAs promocionais de novas matrículas; manter CTAs institucionais. Não alterar benefícios já contratados.
- RN04 — Datas interpretadas em America/Fortaleza. Intervalo ativo: início inclusivo em 2026-12-05T00:00:00-03:00 e fim exclusivo em 2026-12-24T00:00:00-03:00. Centralizar configuração com status, percentual, datas, ano, textos e mensagem. Se houver contador, não reiniciar artificialmente.
- RN05 — JavaScript controla apenas a apresentação, não a elegibilidade comercial. Relógio do dispositivo pode estar incorreto; confirmação pelo CSA. Sem JS, não exibir oferta como ativa por padrão.
- RN06 — Não publicar preços, cargas horárias específicas, datas de turmas ou formas de pagamento não confirmadas. Encaminhar dúvidas ao WhatsApp.
- RN07 — Não inventar aprovações, avaliações, depoimentos, escassez, reconhecimento acadêmico, promessas de aprovação ou dados institucionais.

## Integração com WhatsApp
Número: 5584997086213. Formato: `https://wa.me/5584997086213?text=<mensagem-codificada>`. Usar `encodeURIComponent` nas mensagens geradas por JS. Manter hrefs HTML válidos para funcionar sem JS.
- Geral: “Olá! Conheci o CSA pelo site e gostaria de receber mais informações.”
- Curso/serviço: “Olá! Conheci o CSA pelo site e gostaria de receber mais informações sobre [nome].”
- Campanha ativa: “Olá! Conheci a promoção de matrículas 2027 pelo site do CSA e gostaria de receber informações sobre o desconto de 20%.”
Não implementar chatbot, envio automático ou API paga.

## Requisitos não funcionais
| ID | Requisito |
|---|---|
| RNF01 | Mobile First; testar 320, 375, 480, 768, 1024, 1280 e 1440 px; sem overflow horizontal indevido. |
| RNF02 | HTML semântico, lang=pt-BR, um H1 principal e headings coerentes. |
| RNF03 | Acessibilidade: objetivo WCAG 2.2 AA; teclado, foco visível, contraste, textos alternativos, link de salto, alvos de toque e ARIA somente quando necessária. |
| RNF04 | Compatibilidade com navegadores modernos e degradação funcional sem JS (navegação, conteúdo e WhatsApp). |
| RNF05 | Código legível, separado por responsabilidade, variáveis CSS, funções reutilizáveis e dependências mínimas. |
| RNF06 | Imagens proporcionais e otimizadas; WebP quando viável, dimensões explícitas, lazy loading abaixo da dobra e prioridade para imagem principal. |
| RNF07 | JS defer, fontes display=swap, animações leves e prefers-reduced-motion. |
| RNF08 | SEO: title, description, Open Graph, Twitter Cards, favicon, JSON-LD com dados reais, robots.txt. Canonical e sitemap.xml após domínio confirmado. |
| RNF09 | Privacidade: sem coleta direta de dados, rastreadores, cookies de marketing ou credenciais expostas; avaliar recursos externos e documentos de privacidade aplicáveis. |
| RNF10 | Sem erros de console ou links quebrados identificados nos testes; não declarar testes não executados. |
| RNF11 | Identidade visual consistente com a marca; textos dos banners em HTML; não distorcer fotos nem redesenhar o logo. |

## SEO de referência
- Title: CSA | Curso de Português, Redação e Oratória em Natal – RN
- Description: Cursos de Português, Gramática, Redação, Oratória e preparação para concursos, IFRN e ENEM em Natal – RN. Conheça o CSA e fale conosco pelo WhatsApp.
- Usar naturalmente termos relacionados a cursos em Natal, concursos, IFRN, ENEM e serviços. Evitar repetição artificial de palavras-chave.
- Dados estruturados sem avaliações, preços ou disponibilidade inventados.

## Organização técnica
Estrutura sugerida, ajustável mediante justificativa:
```text
index.html
css/
  variables.css
  reset.css
  components.css
  style.css
  responsive.css
js/
  config.js
  main.js
  whatsapp.js
  navigation.js
  promotion.js
  animations.js
assets/images/
assets/icons/
docs/
robots.txt
.gitignore
README.md
```
Usar CSS Custom Properties, Flexbox, Grid e nomenclatura consistente (BEM sugerido). Em JS, preferir const/let, funções descritivas e validação dos elementos antes de manipulação. Não referenciar arquivos inexistentes. Manter conteúdo essencial no HTML; documentar dados duplicados que precisem de atualização conjunta.

## Validação e entrega
- Conferir todas as 11 ofertas, biografia, contatos e materiais visuais reais.
- Testar menu, âncoras, FAQ, links externos e mensagens de cada oferta.
- Testar campanha com datas simuladas: 04/12, 05/12, 23/12 e 24/12/2026, incluindo limites de horário e estado desativado.
- Testar responsividade, teclado, foco, contraste, imagens, movimento reduzido e funcionamento básico sem JS.
- Verificar console e links; corrigir problemas comprovados.
- Metas Lighthouse, se houver ambiente: Performance ≥90; Accessibility, Best Practices e SEO ≥95. Registrar resultados reais, não presumir conformidade.
- Entregar código-fonte, imagens organizadas, README com execução local, publicação estática (Vercel sugerida), configuração da campanha, testes e pendências.
- Atualizar docs/TAREFAS.md quando disponível. Não reproduzir arquivos inteiros na resposta do Claude Code; informar alterações, testes e bloqueios de forma breve.
