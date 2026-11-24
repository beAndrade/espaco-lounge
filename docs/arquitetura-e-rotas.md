# Arquitetura e rotas — Espaço Lounge

Este documento descreve a arquitetura e o roteamento **como verificado no repositório**. O código prevalece sobre este texto quando houver divergência não corrigida em incremento autorizado.

## Stack (verificado)

| Aspecto        | Estado no repositório |
|----------------|----------------------|
| Framework      | Angular 19           |
| Componentes    | Standalone (`bootstrapApplication` em `src/main.ts`) |
| Linguagem      | TypeScript (`strict: true` em `tsconfig.json`) |
| Estilos        | SCSS (`inlineStyleLanguage` em `angular.json`) |
| SSR / prerender| `ssr.entry` + `"prerender": true` em `angular.json` |

## Organização

- Features em `src/app/features/*` (home, serviços, sobre, avaliações, contato, curso, not-found).
- Configuração de negócio mínima: `src/app/core/config/business.config.ts` — apenas `name` e `fullName`.
- Layout institucional: `InstitutionalLayoutComponent` (`src/app/layout/institutional/`).

## Rotas (`src/app/app.routes.ts`)

| Caminho            | Layout / componente |
|--------------------|---------------------|
| `/`                | Institucional → `HomeComponent` |
| `/servicos`        | Institucional → `ServicesComponent` |
| `/sobre`           | Institucional → `AboutComponent` |
| `/avaliacoes`      | Institucional → `ReviewsComponent` |
| `/contato`         | Institucional → `ContactComponent` |
| `/curso-megahair`  | Fora do layout institucional → `MegaHairCourseComponent` |
| `**` (dentro do layout institucional) | `NotFoundComponent` |

O path `curso-megahair` está no **mesmo nível** que o bloco do layout institucional. Há comentário no arquivo prevendo layout comercial futuro do curso.

## Páginas atuais

As páginas de feature são **placeholders** (conteúdo mínimo ou título; sem copy institucional final).

## Validação (fonte: `package.json`)

Comandos definidos hoje:

| Comando | Função |
|---------|--------|
| `npm start` | Servidor de desenvolvimento (`ng serve`) |
| `npm run build` | Build de produção com prerender |
| `npm test` | Testes unitários (Karma / Jasmine) |
| `npm run serve:ssr:espaco-lounge` | Servidor SSR a partir de `dist/espaco-lounge` (executar build antes) |

**Lint:** não há script `lint` nem configuração de lint referenciada em `package.json`. Validação de estilo/código estático por lint **não está disponível** no projeto neste momento.

## Relação com outros documentos

- `docs/direcao-do-site.md` — blocos de produto e conversão ainda não refletidos em todas as rotas.
- `docs/identidade-visual.md` — decisões visuais; tokens em SCSS ainda placeholder.
- `docs/operacao.md` — processo; não duplica gates nem política de Git aqui.