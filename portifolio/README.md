# Portfólio - João Pedro

Aplicação React (SPA) para portfólio pessoal — inclui Home, listagem de Projetos, páginas dinâmicas por projeto e Contato.

Requisitos: Node 18+ e npm

Como executar em ambiente de desenvolvimento:

```bash
npm install
npm run dev
```

Build para produção:

```bash
npm run build
npm run preview
```

Notas importantes:
- A Home exibe apresentação pessoal, objetivos profissionais, mini biografia e grade de competências (tech stack).
- A página de Projetos lista os projetos a partir de `src/data/projects.json` e cada card abre uma rota dinâmica `/projeto/:slug`.
- A página de Contato tem um formulário com validação client‑side; sem backend o envio usa `mailto:` como fallback.
- Substitua o thumbnail placeholder em `public/projects/jota-cafeteria/thumbnail.svg` por um screenshot real quando disponível.

Deploy sugerido: Vercel ou Netlify — publicar o diretório de build gerado por `npm run build`.

