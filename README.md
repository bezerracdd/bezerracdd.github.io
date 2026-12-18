# bezerracdd.github.io

Portfólio pessoal de **Diego Bezerra** — Senior Data Engineer | Technical Lead.

🔗 **https://bezerracdd.github.io**

## Stack

Site estático em HTML5, CSS e JavaScript nativo (ES Modules), sem etapa de build.
Inter e JetBrains Mono são hospedadas localmente em WOFF2, com licenças OFL preservadas em `assets/fonts/`. O conteúdo e a navegação funcionam sem JavaScript.

## Estrutura

```
.
├── index.html
├── pt/index.html
├── assets/
│   ├── css/main.css
│   ├── js/main.js
│   ├── fonts/
│   │   ├── Inter-latin-v21.woff2
│   │   ├── Inter-OFL.txt
│   │   ├── JetBrainsMono-latin-v24.woff2
│   │   └── JetBrainsMono-OFL.txt
│   └── images/profile/diego-bezerra.jpg
├── favicon.png
├── images/
│   └── logoBezerrad.png
├── robots.txt
├── sitemap.xml
├── THIRD_PARTY_NOTICES.md
└── .nojekyll
```

## Knowledge Base / Base de Conhecimento

### Inventário de publicação

O repositório não contém artigos técnicos, tutoriais ou documentação autoral revisada para publicação. O conteúdo de `index.html` documenta o portfólio e não constitui material editorial independente. O inventário profissional propõe temas, mas os identifica como sugestões sem evidência ou autorização suficientes para publicação.

Os materiais locais incluem currículo e documentos acadêmicos ou profissionais privados, badges e ativos de um site legado. Eles não são fontes publicáveis por padrão. O currículo, diplomas, certificados, históricos e HTML exportado de badges permanecem fora da Base de Conhecimento. Imagens e conteúdo do site legado exigem verificação individual de autoria, licença e autorização. O `LICENSE` raiz é preservado, mas seu escopo histórico sobre os arquivos do template e do portfólio não foi confirmado; cada componente de terceiro também mantém seus próprios termos.

### Arquitetura proposta

Quando houver artigos aprovados, usar páginas HTML estáticas, URLs diretas e um índice curado. Não introduzir gerador de sites, framework, dependência ou etapa de build.

```text
knowledge/
├── index.html
├── assets/
│   └── knowledge.css
└── articles/
    ├── <slug>/
    │   └── index.html
    └── ...
```

O índice apresenta artigos existentes por categoria e idioma. Cada página de artigo terá título, resumo, categoria, autoria confirmada, idioma, data real de atualização, conteúdo, exemplos próprios e referências oficiais. Código ficará em `pre` e `code`, tabelas usarão cabeçalhos semânticos e cada artigo terá breadcrumb até o índice. Só criar uma página quando seu conteúdo estiver revisado e liberado.

As categorias previstas para indexação são:

- Informatica PowerCenter.
- Informatica IDMC.
- MDM & Data Quality.
- Data Engineering.
- Data Warehouse.
- Cloud Computing.
- DataOps.
- AI Engineering, identificada explicitamente como estudos e desenvolvimento profissional.

O HTML e os estilos compartilhados do portfólio serão reutilizados por referência local, com CSS específico da Base de Conhecimento isolado em `knowledge/assets/knowledge.css`. Navegação e conteúdo principal funcionarão sem JavaScript. Uma futura seção ou link no menu deve apontar para o índice somente após existir conteúdo aprovado. O GitHub Pages servirá as rotas diretamente, sem redirecionadores ou páginas vazias.

### Knowledge Base inventory and architecture

No reviewed, authored technical articles, tutorials, or documentation are currently available for publication in this repository. The existing `index.html` documents the portfolio and is not independent editorial content. The professional inventory proposes topics but marks them as suggestions without sufficient evidence or authorization for publication.

Local materials include a private résumé, academic and professional documents, badges, and assets from a legacy website. They are not publishable sources by default. The résumé, diplomas, certificates, transcripts, and exported badge HTML remain excluded from the Knowledge Base. Legacy site content and images require individual authorship, license, and permission checks. The root `LICENSE` is preserved, but its historical scope over template and portfolio files has not been confirmed; each third-party component also retains its own terms.

Once articles are approved, use static HTML pages, direct URLs, and a curated index. Do not add a site generator, framework, dependency, or build step.

```text
knowledge/
├── index.html
├── assets/
│   └── knowledge.css
└── articles/
    ├── <slug>/
    │   └── index.html
    └── ...
```

The index will list existing articles by category and language. Each article will include a title, summary, category, confirmed authorship, language, actual update date, content, original examples, and official references. Use semantic `pre` and `code` for code, semantic table headers, and breadcrumbs to the index. Create a page only after its content is reviewed and approved.

Planned index categories are Informatica PowerCenter, Informatica IDMC, MDM & Data Quality, Data Engineering, Data Warehouse, Cloud Computing, DataOps, and AI Engineering. Label AI Engineering articles as professional learning and development.

Reuse the portfolio's local HTML and styles by reference, and isolate Knowledge Base-specific styles in `knowledge/assets/knowledge.css`. Core content and navigation must work without JavaScript. Add a menu link or section only after approved content exists. GitHub Pages will serve direct static routes without redirects or empty pages.

## Desenvolvimento local

Trabalhe em `portfolio-v2`. Os arquivos `css/main.css` e `js/main.js` na estrutura antiga não são carregados pela página.

Guarde originais de currículos, diplomas e certificados em armazenamento privado fora do repositório. As regras do `.gitignore` para `assets/documents/`, `assets/images/certifications/` e `*:Zone.Identifier` reduzem inclusões acidentais no Git, mas não restringem o acesso HTTP. Revise cada arquivo antes de disponibilizá-lo.

O Git ignora todo o conteúdo de `assets/images/badges/` enquanto a titularidade, a relação com credenciais e a autorização de divulgação das imagens não forem confirmadas. O `.gitignore` não impede a publicação de arquivos que já estejam rastreados.

Para testar por HTTP sem expor a raiz do repositório, sirva somente uma cópia dos recursos aprovados. Não copie documentos privados, badges ou ativos legados cuja origem esteja pendente. A prévia usa uma cópia temporária e precisa ser recriada após alterações.

```bash
preview=$(mktemp -d) &&
cp --parents index.html pt/index.html \
  robots.txt sitemap.xml .nojekyll assets/css/main.css assets/js/main.js \
  assets/fonts/Inter-latin-v21.woff2 assets/fonts/Inter-OFL.txt \
  assets/fonts/JetBrainsMono-latin-v24.woff2 assets/fonts/JetBrainsMono-OFL.txt \
  assets/images/profile/diego-bezerra.jpg "$preview" &&
python3 -m http.server 8000 --bind 127.0.0.1 --directory "$preview"
```

## Release 2.0.0 — publicação e operação

### Arquitetura de publicação

O site é estático: HTML independente para inglês (`index.html`) e português (`pt/index.html`), com CSS, JavaScript, imagem e fontes locais compartilhados. O workflow `.github/workflows/deploy-pages.yml` valida e empacota uma allowlist explícita de 12 arquivos; não copia o repositório inteiro. `.nojekyll` é incluído no artefato.

Pull requests destinados a `main` executam validações e geram o artefato, sem publicar. A implantação só pode ser iniciada manualmente por `workflow_dispatch` na branch `main`, usa o ambiente `github-pages` e serializa implantações concorrentes. O workflow não altera configurações remotas do Pages. Antes da primeira implantação, o administrador deve selecionar *Settings → Pages → Build and deployment → Source: GitHub Actions* e configurar proteção do ambiente, se desejado.

As Actions são fixadas em commits oficiais imutáveis: `actions/checkout` v7.0.1, `actions/upload-pages-artifact` v5.0.0 e `actions/deploy-pages` v5.0.1. O deploy recebe apenas `pages: write` e `id-token: write`; a validação tem somente `contents: read`.

### Procedimento de implantação

1. Revisar e aprovar um pull request para `main`; a validação não publica.
2. Após a mudança aprovada chegar a `main`, abrir *Actions → Validate and deploy Portfolio 2.0 → Run workflow* e selecionar `main`.
3. Confirmar que a etapa de validação concluiu e então acompanhar o job no ambiente `github-pages`.
4. Conferir as versões EN/PT, recursos, links e metadados no domínio publicado. Repetir Lighthouse em produção, nos quatro perfis, registrando viewport e condições de auditoria.

### Rollback

Identificar o último commit conhecido como bom, preparar uma reversão por pull request e revisar a validação. Depois que a reversão aprovada estiver em `main`, iniciar manualmente o workflow nessa branch. O mesmo allowlist e os mesmos testes são aplicados; não é necessário publicar uma cópia do repositório.

### Manutenção e segurança

Ao mudar o site, atualizar as duas páginas de forma equivalente e revisar a allowlist no workflow, os recursos referenciados, o sitemap e `THIRD_PARTY_NOTICES.md`. A validação falha quando falta um arquivo permitido, há arquivo privado rastreado, symlink no checkout ou conjunto do artefato diferente dos 12 caminhos aprovados. Arquivos fora do artefato ainda podem ficar acessíveis no repositório GitHub; portanto, revisar todos os arquivos candidatos antes de qualquer commit. O `.gitignore` evita algumas inclusões acidentais, mas não remove arquivos já rastreados nem controla acesso HTTP.

O `LICENSE` raiz original foi restaurado integralmente a partir de `HEAD`. Ele declara MIT e copyright de 2021 a `franklin390`; não foi possível confirmar seu escopo histórico sobre arquivos do template e do portfólio. Mantê-lo preserva o aviso existente, sem resolver essa incerteza nem substituir os avisos específicos em `THIRD_PARTY_NOTICES.md`. O arquivo não integra o artefato do GitHub Pages. Permanecem pendentes as origens de alguns ativos legados, que não integram o artefato autorizado.

### Lighthouse — medições locais fornecidas

| Versão / perfil | Performance | Accessibility | Best Practices | SEO | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| English — Desktop | 100 | 100 | 96 | 100 | 0 |
| English — Mobile | 98 | 100 | 96 | 100 | 0 |
| Português — Desktop | 100 | 100 | 96 | 100 | 0 |
| Português — Mobile | 100 | 100 | 96 | 100 | 0 |

Essas notas foram medidas localmente e informadas pelo proprietário; não foram reproduzidas neste ambiente. A área de visualização estava reduzida durante as auditorias. São resultados de laboratório, não garantia de experiência real. Repetir as quatro medições em produção e registrar viewport normal, condições de rede/dispositivo e relatório Lighthouse antes de considerar as metas confirmadas para a release.

### Publishing architecture

This is a static site: independent English (`index.html`) and Brazilian Portuguese (`pt/index.html`) documents share local CSS, JavaScript, image, and fonts. `.github/workflows/deploy-pages.yml` validates and packages an explicit 12-file allowlist rather than copying the repository. `.nojekyll` is included.

Pull requests targeting `main` validate and create the artifact without deploying. Deployment is available only through manual `workflow_dispatch` on `main`, uses the `github-pages` environment, and serializes concurrent deployments. The workflow does not change remote Pages settings. Before the first deployment, a repository administrator must select *Settings → Pages → Build and deployment → Source: GitHub Actions* and may configure environment protection.

### Deployment and rollback

Review and merge an approved pull request to `main`. Then use *Actions → Validate and deploy Portfolio 2.0 → Run workflow* with `main` selected and inspect the deployment in the `github-pages` environment. For rollback, prepare and review a revert pull request to the last known-good version, merge it to `main`, and manually run the workflow again. The allowlist and checks apply to the rollback too.

Keep EN and PT content equivalent; update the allowlist, local references, sitemap, and `THIRD_PARTY_NOTICES.md` together. Files outside the artifact can still be exposed by GitHub repository access. `.gitignore` is not a security boundary for tracked files. Review all commit candidates for private data before committing. The original root `LICENSE` has been restored byte-for-byte from `HEAD`; it states MIT and copyright 2021 franklin390, but its historical scope over template and portfolio files is unconfirmed. It is excluded from the Pages artifact, and its notice does not replace individual third-party notices. Some legacy asset provenance remains pending and those assets are excluded from the artifact.

### Lighthouse — locally supplied measurements

| Language / profile | Performance | Accessibility | Best Practices | SEO | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| English — Desktop | 100 | 100 | 96 | 100 | 0 |
| English — Mobile | 98 | 100 | 96 | 100 | 0 |
| Portuguese — Desktop | 100 | 100 | 96 | 100 | 0 |
| Portuguese — Mobile | 100 | 100 | 96 | 100 | 0 |

The owner supplied these local measurements; they were not reproduced in this environment. The audit viewport area was reduced. Lab scores do not guarantee field experience. Repeat all four Lighthouse profiles against production with a normal viewport and record the viewport and test conditions before treating the release targets as confirmed.

## Avisos de terceiros / Third-party notices

Consulte [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) para as licenças, atribuições e pendências de origem verificadas.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for verified licenses, attributions, and unresolved asset origins.

## Licença / License

O repositório preserva o aviso MIT original em `LICENSE`; o escopo histórico desse aviso não está confirmado. As dependências e os ativos de terceiros mantêm também suas licenças e atribuições próprias, documentadas em `THIRD_PARTY_NOTICES.md`.

The repository preserves its original MIT notice in `LICENSE`; that notice's historical scope is unconfirmed. Third-party dependencies and assets also retain their own licenses and attribution requirements, documented in `THIRD_PARTY_NOTICES.md`.
