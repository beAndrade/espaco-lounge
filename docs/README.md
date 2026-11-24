# Documentação — Espaço Lounge

Este índice indica onde está cada fonte de verdade do projeto. Ele não descreve o processo operacional nem o formato dos prompts.

## Hierarquia

1. `package.json` é a fonte de verdade dos scripts e dos comandos definidos no projeto.
2. O código e as configurações técnicas são a fonte de verdade do comportamento e da estrutura implementados. Consulte `src/`, `angular.json` e os arquivos `tsconfig*.json` para saber o que o projeto faz hoje.
3. `docs/operacao.md` é a fonte de verdade do processo operacional.
4. `docs/contrato-de-prompts.md` é a fonte de verdade do formato dos prompts GPT para o Cursor, subordinado a `docs/operacao.md`.
5. Os documentos de produto, visual e arquitetura de rotas (abaixo) são fonte de verdade para decisões aprovadas e direção documentada; o código prevalece para o que já está implementado.

Se uma descrição neste índice divergir de um script, prevalece `package.json`. Se divergir do comportamento implementado, prevalecem o código e as configurações. Dados institucionais concretos não são inventados na documentação.

## Documentos existentes

- [README.md](../README.md) — pitch do projeto (site institucional + rota do curso), link para este índice e comandos de execução e validação.
- `docs/README.md` — este índice.
- [docs/operacao.md](operacao.md) — papéis, fluxo, gates de aprovação, bloqueios e política de Git e documentação.
- [docs/contrato-de-prompts.md](contrato-de-prompts.md) — estrutura dos prompts GPT para o Cursor.
- [docs/identidade-visual.md](identidade-visual.md) — decisões aprovadas de logo, tipografia, cores e navbar; estado dos assets e tokens no repositório.
- [docs/direcao-do-site.md](direcao-do-site.md) — direção institucional, conversão, blocos de conteúdo, referência estrutural e regras sobre dados concretos.
- [docs/arquitetura-e-rotas.md](arquitetura-e-rotas.md) — stack, rotas, organização de pastas e comandos de validação (incluindo ausência de lint).
- [../.cursor/agents/architecture-review.md](../.cursor/agents/architecture-review.md) — revisão de arquitetura, somente leitura.
- [../.cursor/agents/implementation.md](../.cursor/agents/implementation.md) — execução do escopo aprovado, sem commit.
- [../.cursor/agents/qa.md](../.cursor/agents/qa.md) — validação independente, somente leitura.

## O que esta documentação não autoriza

A existência deste índice, ou a aprovação de um planejamento, não autoriza implementação. Cada alteração do repositório depende de escopo e autorização próprios.