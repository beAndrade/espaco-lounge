# Documentação — Espaço Lounge

Este índice indica onde está cada fonte de verdade do projeto. Ele não descreve o processo operacional nem o formato dos prompts.

## Hierarquia

Enquanto um documento abaixo não existir, a regra correspondente ainda não está formalizada.

1. `package.json` é a fonte de verdade dos scripts e dos comandos definidos no projeto.
2. O código e as configurações técnicas são a fonte de verdade do comportamento e da estrutura implementados. Consulte `src/`, `angular.json` e os arquivos `tsconfig*.json` para saber o que o projeto faz hoje.
3. `docs/operacao.md` será a fonte de verdade do processo operacional, depois de criado e aprovado. Ainda não existe.
4. `docs/contrato-de-prompts.md` será a fonte de verdade do formato dos prompts GPT para o Cursor. Ficará subordinado a `docs/operacao.md`. Ainda não existe.

Se uma descrição no `README.md` divergir de um script, prevalece `package.json`. Se divergir do comportamento implementado, prevalecem o código e as configurações.

## Documentos existentes

- [README.md](../README.md) — identidade do site e comandos de execução e validação.
- `docs/README.md` — este índice.

## Documentos planejados

Ainda não criados:

- `docs/operacao.md` — processo operacional.
- `docs/contrato-de-prompts.md` — formato dos prompts GPT para o Cursor.

## O que esta documentação não autoriza

A existência deste índice, ou a aprovação de um planejamento, não autoriza implementação. Cada alteração do repositório depende de escopo e autorização próprios.
