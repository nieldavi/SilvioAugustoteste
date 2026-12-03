# CSA — Catálogo de imagens

Objetivo: localizar os materiais sem precisar abrir todas as imagens a cada tarefa no Claude Code. Os dez arquivos originais foram fornecidos na conversa. Os nomes de destino abaixo são propostos; a renomeação/cópia deve ocorrer no projeto antes de referenciá-los no HTML.

## Inventário
Todos os nomes de destino são relativos a `assets/images/`. Os nomes originais incluem o prefixo `WhatsApp Image 2026-12-03 at `.

| Sufixo do arquivo original | Nome de destino | Dimensões (px) | Conteúdo | Uso sugerido |
|---|---|---|---|---|
| `09.12.25.jpeg` | `institucional-01.jpeg` | 1600 × 1240 | Banner institucional com lista de ofertas e contato, fundo azul e amarelo | Referência visual; uso opcional |
| `09.12.04.jpeg` | `institucional-02.jpeg` | 1600 × 1241 | Banner institucional com lista de ofertas e contato, fundo escuro | Referência visual; uso opcional |
| `09.11.32.jpeg` | `curso-oratoria.jpeg` | 1080 × 1350 | Banner Oratória passo a passo | Card ou divulgação de oratória, opcional |
| `09.11.27.jpeg` | `curso-portugues.jpeg` | 1080 × 1350 | Banner Português passo a passo | Card ou divulgação de português, opcional |
| `09.11.23.jpeg` | `curso-redacao.jpeg` | 1080 × 1350 | Banner Redação passo a passo | Card ou divulgação de redação, opcional |
| `09.11.16.jpeg` | `curso-ifrn.jpeg` | 1080 × 1350 | Banner Gramática e Redação para IFRN | Card preparatório IFRN, opcional |
| `09.11.11.jpeg` | `curso-enem.jpeg` | 1080 × 1350 | Banner Linguagens e Dissertação para ENEM | Card preparatório ENEM, opcional |
| `09.10.25.jpeg` | `logo-csa.jpeg` | 1600 × 1094 | Logotipo CSA com slogan em fundo azul | Header e footer |
| `09.10.12.webp` | `professor-microfone.webp` | 720 × 720 | Retrato profissional com microfone | Hero ou seção Professor |
| `09.08.59.jpeg` | `promocao-2027.jpeg` | 1080 × 1350 | Banner de desconto de 20% para matrículas 2027 | Referência da campanha; exibição somente conforme vigência |

## Textos alternativos sugeridos
Usar somente quando a imagem comunicar informação relevante. Se for redundante com texto HTML adjacente, usar alt vazio quando adequado.

- `institucional-01.jpeg`: Peça institucional do CSA com cursos e serviços.
- `institucional-02.jpeg`: Divulgação dos cursos e serviços do CSA.
- `curso-oratoria.jpeg`: Material de divulgação do curso de Oratória passo a passo.
- `curso-portugues.jpeg`: Material de divulgação do curso de Português e Gramática.
- `curso-redacao.jpeg`: Material de divulgação do curso de Redação passo a passo.
- `curso-ifrn.jpeg`: Material de divulgação do preparatório para o IFRN.
- `curso-enem.jpeg`: Material de divulgação do preparatório para o ENEM.
- `logo-csa.jpeg`: CSA — Curso Sílvio Augusto, Ensino de Excelência.
- `professor-microfone.webp`: Fotografia institucional de um palestrante com microfone.
- `promocao-2027.jpeg`: Material da campanha de matrículas 2027 do CSA.

## Estratégia de uso
- Prioridade: logotipo e fotografia profissional. Utilizar a foto real no hero ou na apresentação; evitar duplicação desnecessária.
- Banners institucionais: referência de identidade visual; não precisam ser carregados no site.
- Banners de cursos: opcionais, conforme composição. Os demais cursos podem utilizar ícones; não inventar fotografias.
- Campanha: reconstruir oferta em HTML, conforme RN01–RN05 de REQUISITOS.md. Não carregar o banner encerrado como publicidade ativa.
- Logotipo disponível tem fundo azul. Não afirmar que existe versão vetorial ou transparente; solicitar futuramente se necessário.

## Organização e otimização
- Copiar os originais para os nomes de destino sem alterar conteúdo. Preservar os originais fora da pasta de publicação quando possível.
- Se gerar variantes WebP ou tamanhos responsivos, atualizar os caminhos reais no HTML e registrar nomes neste documento.
- Manter proporção; não distorcer imagens ou alterar aparência das pessoas. Para banners, preferir object-fit: contain; para fotos, validar enquadramento.
- Definir width e height intrínsecos; usar srcset/sizes se houver variantes reais.
- Imagem principal: não aplicar lazy loading; considerar fetchpriority="high" quando for o elemento LCP. Demais imagens abaixo da dobra: loading="lazy" e decoding="async" quando adequado.
- Não ampliar imagens além do necessário nem carregar originais grandes sem avaliar qualidade e peso. Não converter a foto WebP em JPEG sem motivo.
- Evitar arquivos inexistentes, URLs externas de imagens e substituições por bancos de imagens.

## Uso com Claude Code
Consultar este catálogo antes de abrir arquivos binários. Abrir apenas a imagem necessária quando houver decisão visual ou validação de enquadramento. Não ler todas as imagens novamente a cada ajuste. Conferir os caminhos no diretório de trabalho; os nomes aqui são o padrão de destino, não prova de que os arquivos já foram copiados.
