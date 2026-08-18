# Clínica Crezo — Landing Page

Landing page de um consultório odontológico construída com **HTML, CSS e JavaScript puros** (sem build, sem dependências).

## Estrutura

```
.
├── index.html            # marcação semântica + dados estruturados (JSON-LD)
├── css/styles.css        # design tokens e componentes
├── js/main.js            # comportamentos (menu, accordion, form, reveal)
├── assets/img/           # ilustrações SVG, favicon e imagem de compartilhamento
├── site.webmanifest      # PWA básico
├── robots.txt
└── sitemap.xml
```

## Como executar

Basta abrir `index.html` no navegador. Para servir localmente:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Paleta

| Token | Hex |
| --- | --- |
| Primary | `#236B68` |
| Primary Dark | `#174B49` |
| Background | `#F7F7F4` |
| Surface | `#FFFFFF` |
| Text | `#242827` |
| Muted | `#737B78` |
| Accent | `#B5C8C1` |

Definidos como custom properties em `:root` (`css/styles.css`).

## UI / UX

- Layout responsivo com CSS Grid/Flexbox e tipografia fluida (`clamp()`).
- Hierarquia visual clara, um CTA primário por seção e prova social próxima à decisão.
- Menu mobile, botão flutuante de ligação e formulário com validação inline e máscara de telefone.
- Microinterações discretas (revelação ao rolar, contadores, hover) desativadas em `prefers-reduced-motion`.

## Acessibilidade

- HTML semântico, landmarks, skip link e hierarquia de headings consistente.
- Accordion no padrão WAI-ARIA (`aria-expanded`/`aria-controls`, navegação por setas).
- Foco visível, rótulos associados, mensagens de erro em `role="alert"` e contraste AA.

## SEO

- Title/description otimizados, canonical, Open Graph e Twitter Cards.
- Dados estruturados `Dentist` (NAP, horários, avaliação) e `FAQPage`.
- `robots.txt`, `sitemap.xml`, imagens SVG leves, `loading="lazy"` e JS com `defer`.

## Integração do formulário

O envio está simulado em `js/main.js` (`initForm`). Para produção, substitua o trecho comentado por um `fetch()` para o endpoint da clínica ou serviço de e-mail.

## Conteúdo

Nome, endereço, telefones, valores e depoimentos são fictícios e servem de exemplo — substitua pelos dados reais antes de publicar.
