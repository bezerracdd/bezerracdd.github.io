# Portfolio 2.0 — Diego Bezerra

Estas instruções se aplicam a todo o repositório `bezerracdd/bezerracdd.github.io`, hospedado no GitHub Pages.

## Regras de desenvolvimento

- Antes de editar, confira a branch e o `git status`. Nesta fase, trabalhe exclusivamente em `portfolio-v2`. Se outra branch estiver ativa, informe a divergência antes de editar.
- Não altere `main`, a branch de produção.
- Obtenha autorização prévia para cada commit, push, merge ou publicação.
- Não instale dependências nem adote frameworks sem aprovação prévia.
- Antes de remover arquivos legados, verifique referências diretas e indiretas, URLs públicas e licenças. Só remova os arquivos após obter aprovação.
- Trabalhe em etapas pequenas. Preserve as funcionalidades existentes até validar suas substituições.
- Use a skill `orca-cli` quando necessário, por exemplo, para inspeção visual e testes de navegação.

## Posicionamento profissional

Apresente Diego como profissional com mais de 10 anos de experiência, com foco em Engenharia de Dados e Liderança Técnica. Destaque Data Integration, Data Quality, Master Data Management (MDM), Informatica PowerCenter, IDMC, Databricks, PySpark, AWS e DataOps.

Apresente AI Engineering como área de desenvolvimento profissional e de projetos de estudo. Não atribua experiência em produção nessa área.

- Use apenas informações confirmadas. Não invente cargos, períodos, resultados, métricas, certificações ou credenciais.
- Não publique informações confidenciais de clientes, dados pessoais sensíveis, campos provisórios ou instruções de edição.
- Nos estudos de caso, descreva o problema, a contribuição de Diego, as decisões de arquitetura e os resultados verificáveis.

## Seções e recursos obrigatórios

- Home / Hero, About Me e Professional Experience.
- Technical Skills, Certifications e Education.
- Featured Projects, Professional Case Studies e Knowledge Base.
- Contact e Download CV.
- Language Selector com English e Português. Mantenha as versões equivalentes em conteúdo e indique o idioma de cada página no atributo `lang`.

## Arquitetura

- Use HTML5 semântico, CSS modular e JavaScript nativo com ES Modules. Separe conteúdo, estilos e comportamento de forma incremental.
- Preserve a hospedagem estática no GitHub Pages, com `index.html` e `.nojekyll` na raiz. Garanta acesso direto às páginas internas.
- Aplique Progressive Enhancement. O conteúdo principal e a navegação, inclusive no celular, devem funcionar sem JavaScript. Ative animações de entrada somente após inicializar o mecanismo que revela os elementos.
- O diagnóstico encontrou estilos e scripts incorporados em `index.html`. Confirme quais recursos a página carrega antes de editar os antigos `css/main.css` e `js/main.js`.

## Sistema de design

Priorize uma identidade moderna, profissional, tecnológica e minimalista. Use Inter nos títulos e textos e JetBrains Mono nos destaques técnicos. Centralize a paleta em propriedades personalizadas do CSS.

| Papel | Cor |
| --- | --- |
| Background | `#080D18` |
| Surface | `#111827` |
| Elevated Surface | `#1E293B` |
| Primary | `#38BDF8` |
| Secondary | `#2DD4BF` |
| Accent | `#A78BFA` |
| Primary Text | `#F8FAFC` |
| Secondary Text | `#CBD5E1` |
| Muted Text | `#94A3B8` |
| Border | `#334155` |

## Qualidade e validação

- Adote layout responsivo mobile-first. Teste telas pequenas e grandes, transições entre larguras e zoom de 200%.
- Busque conformidade com WCAG 2.2 AA. Verifique contraste, hierarquia de títulos, textos alternativos, navegação por teclado, foco visível e preferência por movimento reduzido.
- Teste o menu móvel com teclado e Escape. Evite que leitores de tela anunciem cada caractere de textos animados.
- Para SEO, revise títulos, descrições, URLs canônicas, Open Graph e dados estruturados. Mantenha o sitemap alinhado às páginas publicadas.
- Para desempenho, otimize fontes e imagens, defina dimensões das imagens e evite carregar recursos sem uso.
- Teste o site por HTTP, com e sem JavaScript. As metas são zero links internos quebrados e zero erros JavaScript nos fluxos testados.
- No Lighthouse, a meta é **95 ou mais em cada categoria** — Performance, Accessibility, Best Practices e SEO. Registre a página, o perfil de dispositivo e as notas medidas. Identifique o que não foi medido e nunca presuma resultados.

## Fluxo de trabalho

1. **Analisar** o pedido, o estado do repositório e as referências afetadas.
2. **Planejar** a menor mudança que atenda ao pedido e definir como validá-la.
3. **Implementar** apenas o escopo autorizado.
4. **Testar** os fluxos afetados com as verificações aplicáveis à tarefa.
5. **Revisar** as alterações, o `git status` e possíveis regressões.
6. **Relatar** após cada tarefa os arquivos criados, modificados ou removidos, os testes executados, os resultados e as limitações.
7. **Aguardar aprovação** antes de publicar.
