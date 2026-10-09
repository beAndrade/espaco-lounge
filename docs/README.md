# Documentação — Espaço Lounge

Este índice indica onde está cada fonte de verdade do projeto. Ele não descreve o processo operacional nem o formato dos prompts.

## Hierarquia

1. `package.json` é a fonte de verdade dos scripts e dos comandos definidos no projeto.
2. O código e as configurações técnicas são a fonte de verdade do comportamento e da estrutura implementados. Consulte `src/`, `angular.json` e os arquivos `tsconfig*.json` para saber o que o projeto faz hoje.
3. `docs/operacao.md` é a fonte de verdade do processo operacional.
4. `docs/contrato-de-prompts.md` é a fonte de verdade do formato dos prompts GPT para o Cursor, subordinado a `docs/operacao.md`.

Se uma descrição no `README.md` divergir de um script, prevalece `package.json`. Se divergir do comportamento implementado, prevalecem o código e as configurações.

## Documentos existentes

- [README.md](../README.md) — identidade do site e comandos de execução e validação.
- `docs/README.md` — este índice.
- [docs/operacao.md](operacao.md) — papéis, fluxo, gates de aprovação, bloqueios e política de Git e documentação.
- [docs/contrato-de-prompts.md](contrato-de-prompts.md) — estrutura dos prompts GPT para o Cursor.
- [../.cursor/agents/architecture-review.md](../.cursor/agents/architecture-review.md) — revisão de arquitetura, somente leitura.
- [../.cursor/agents/implementation.md](../.cursor/agents/implementation.md) — execução do escopo aprovado, sem commit.
- [../.cursor/agents/qa.md](../.cursor/agents/qa.md) — validação independente, somente leitura.

## O que esta documentação não autoriza

A existência deste índice, ou a aprovação de um planejamento, não autoriza implementação. Cada alteração do repositório depende de escopo e autorização próprios.
