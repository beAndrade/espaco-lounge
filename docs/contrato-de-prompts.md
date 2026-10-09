# Contrato de prompts GPT → Cursor

Este contrato padroniza os prompts que o GPT envia ao Cursor no projeto `espaco-lounge`. Ele define a estrutura desses prompts. Não substitui o processo.

`docs/operacao.md` prevalece para o processo operacional. Se este contrato e o processo conflitarem, a execução para. O responsável decide qual regra prevalece.

Aprovar este contrato não autoriza a implementação de nenhum incremento. Cada execução depende de escopo e autorização próprios.

Os agentes `architecture-review`, `implementation` e `qa` estão em `.cursor/agents/`. A autorização do responsável continua obrigatória. Impeccable não está instalado.

## Identificação obrigatória

Todo prompt declara:

- Modo: `Plan Mode` ou `Agent Mode`.
- Projeto: `espaco-lounge`.
- Incremento e subetapa.
- Papel esperado.
- Objetivo da execução.
- Estado atual confirmado do trabalho.
- O que já foi aprovado e o que permanece pendente.

O modo corresponde à tarefa:

- `Plan Mode` serve para inspeção, diagnóstico, planejamento e revisão de plano, sem autorização para modificar arquivos.
- `Agent Mode` serve para executar alterações explicitamente autorizadas.
- Architecture Review e QA permanecem somente leitura, mesmo que o Cursor esteja em outro modo.

Um prompt de planejamento ou de revisão não pede implementação.

## Contexto e fontes de verdade

O prompt indica os documentos e arquivos a consultar. Quando for relevante, registra branch, commit esperado, o que já está implementado, decisões congeladas e etapas anteriores concluídas.

Memória de conversa não prova que um arquivo existe. O Cursor verifica a existência e o conteúdo dos caminhos citados.

A hierarquia de fontes é a de `docs/operacao.md`: `package.json` para scripts, código e configurações para o comportamento implementado, `docs/operacao.md` para o processo, e este arquivo para a estrutura dos prompts.

## Escopo e limites

Todo prompt de execução declara:

- Arquivos autorizados para criação ou alteração.
- Alterações permitidas.
- Exclusões explícitas.
- Decisões que não podem ser reabertas.
- Achados fora do escopo, que são relatados e não corrigidos.

É proibido ampliar o escopo, inventar informações institucionais ou executar a etapa seguinte sem autorização explícita. Regras e arquivos do projeto Nexa não entram neste repositório.

## Critérios de aceite e validação

Os critérios são verificáveis e proporcionais ao incremento.

Quando se aplicar, o prompt exige:

- Comandos executados e resultados.
- Build e testes pertinentes.
- Revisão do diff.
- `git diff --check`.
- Conferência do staging arquivo por arquivo.
- Evidências de comportamento e dos critérios funcionais.
- Registro do que não foi executado e de outras limitações.

Um teste ou comando não executado não é declarado aprovado.

## Entregáveis e relatório

Todo prompt define os entregáveis e pede um relatório com:

- Resumo do trabalho.
- Arquivos criados, alterados ou removidos.
- Critérios de aceite e as evidências correspondentes.
- Comandos executados e resultados.
- Falhas, limitações e achados fora do escopo.
- Hash e mensagem do commit, se houver.
- Estado final da branch e da worktree.
- Pendências e decisões que dependem do responsável.

## Falhas e condições de parada

Divergência entre código e documentação: descrever a divergência e as evidências. Não escolher em silêncio qual fonte alterar. Parar quando a decisão afetar produto, arquitetura ou escopo.

Falha de build, teste ou outra validação obrigatória: não declarar o incremento concluído. Não criar o commit previsto enquanto a falha obrigatória estiver pendente. Informar o comando, o resultado e a relação provável com o incremento, sem tratar suposição como fato.

Alterações preexistentes: preservá-las e não incluí-las no staging. Parar se impedirem uma execução segura.

Informação insuficiente: não inventar dados, comandos, critérios de aceite ou decisões. Pedir esclarecimento ao responsável.

Achados fora do escopo: registrar no relatório. Não corrigir sem autorização.

Revisão reprovada: bloquear o avanço. Corrigir somente dentro do escopo autorizado. Repetir as validações e pedir nova revisão independente.

## Git no prompt

Todo prompt que autorizar alterações exige:

- Inspeção inicial da branch, do status e dos commits recentes.
- Proteção das alterações preexistentes.
- Revisão do diff.
- Staging limitado aos arquivos autorizados e esvaziado ao encerrar.
- Mensagem de commit escrita naquele prompt, para o responsável usar depois da revisão. A mensagem de outro trabalho não é reutilizada.
- O agente não cria o commit.
- Ausência de push, merge, rebase ou troca de branch sem autorização explícita.

A política permanente de commit, prefixos e bloqueios está em `docs/operacao.md`. O responsável cria o commit isolado depois de revisar o relatório e o diff. Prompts de planejamento e de revisão somente leitura não pedem commit.

## Tipos de prompt

- Planejamento: `Plan Mode`. Entrega diagnóstico, alternativas, dependências, critérios de aceite e plano de execução. Não altera arquivos.
- Architecture Review: somente leitura. Emite parecer sobre plano, riscos e coerência: aprovado, aprovado com condições ou reprovado. Não implementa.
- Implementação: `Agent Mode`. Executa o escopo aprovado, nos arquivos autorizados, com critérios de aceite, validação, regras de Git e relatório. Não declara QA e não cria commit.
- QA: somente leitura e independente de quem implementou. Verifica critérios, evidências e defeitos. Emite parecer aprovado ou reprovado. Não corrige arquivos.
- Product / Design: especifica problema, escopo, experiência e aceite, conforme o incremento. Não autoriza implementação por si só.
- Impeccable: apoia o craft visual somente quando o responsável tiver aprovado o uso. Não substitui Architecture Review nem QA funcional. Não está instalado por este contrato.

## Modelo reutilizável

Copie o bloco abaixo. Omita uma seção somente quando ela não se aplicar à tarefa. Não omita modo, projeto, papel, objetivo, escopo ou exclusões, critérios de aceite, condições de parada e a instrução de encerrar.

```text
Modo: Plan Mode | Agent Mode
Projeto: espaco-lounge
Incremento e subetapa:
Papel:
Objetivo:

Contexto confirmado:
- Branch e commit esperados:
- Estado atual verificado:
- Já aprovado:
- Pendente:

Fontes a consultar:
- [preencher]

Aprovações e decisões congeladas:
- [preencher]

Escopo incluído:
- [preencher]

Escopo excluído:
- [preencher]

Arquivos autorizados:
- [preencher]

Critérios de aceite:
- [preencher]

Validação e evidências:
- [preencher]

Regras de Git:
- Inspecionar branch, status e commits recentes antes de editar.
- Não incluir alterações preexistentes.
- Revisar o diff e executar git diff --check.
- Staging somente dos arquivos autorizados.
- Mensagem de commit deste incremento, para o responsável usar depois da revisão:
- Não criar o commit. Deixar o staging vazio.
- Não fazer push, merge, rebase nem troca de branch.

Condições de parada:
- Divergência material com o contexto confirmado.
- Alteração preexistente que impeça execução segura.
- Informação ou decisão insuficiente.
- Validação obrigatória com falha.
- Arquivo alheio no staging.
- Conflito entre docs/operacao.md e este contrato.

Entregáveis e relatório final:
- Resumo, arquivos, evidências, comandos, falhas, limitações e achados fora do escopo.
- Hash e mensagem do commit, se houver.
- Estado final da branch e da worktree.
- Pendências para o responsável.

Encerramento:
Pare ao terminar. Aguarde autorização explícita antes do próximo incremento.
```
