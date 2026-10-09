# Processo operacional — Espaço Lounge

Este documento é a fonte de verdade do processo operacional do Espaço Lounge. Ele define como o trabalho é planejado, aprovado, implementado, validado e concluído.

A aprovação deste modelo não autoriza incrementos futuros. Cada incremento depende de escopo definido e de autorização explícita do responsável.

`docs/contrato-de-prompts.md` é a fonte de verdade da estrutura dos prompts GPT para o Cursor e permanece subordinado a este processo. Se os documentos conflitarem, a execução para. O responsável decide qual regra prevalece. Nenhuma das duas é ignorada em silêncio.

Este processo vale apenas para o repositório `espaco-lounge`. Regras e arquivos do projeto Nexa não fazem parte dele.

Os agentes `architecture-review`, `implementation` e `qa` estão em `.cursor/agents/`. Product / Design e Impeccable não têm agente.

## Papéis

### Product / Design

Define, conforme o tipo de incremento, o problema, o objetivo, o escopo, as regras de negócio, a experiência e os critérios de aceite. Define o que está dentro e o que está fora do escopo.

Não autoriza implementação por conta própria. Não substitui Architecture Review nem QA.

Entrega a definição do incremento: objetivo, limites e critérios de aceite.

### Architecture Review

Revisa, de forma independente, o plano técnico, o escopo, os riscos, as dependências e a coerência com a arquitetura e a documentação.

Atua somente em leitura. Não altera arquivos e não implementa correções.

Emite um parecer: aprovado, aprovado com condições ou reprovado. Condições pendentes são resolvidas antes da implementação.

Entrega o parecer e as condições, quando houver.

### Implementation Agent

Implementa somente o escopo explicitamente aprovado. Consulta as fontes de verdade pertinentes antes de alterar arquivos.

Não amplia o escopo, não reabre decisões congeladas e não inventa dados institucionais. Não altera arquivos preexistentes alheios ao incremento.

Relata alterações, validações, limitações e problemas encontrados. A própria implementação não é aprovação de QA. Não cria commit.

Entrega as mudanças do escopo e o relatório do que foi feito e verificado.

### QA Agent

Atua de forma independente de quem implementou, e somente em leitura.

Verifica critérios de aceite, o comportamento afetado, regressões pertinentes, validações e evidências. Não modifica arquivos e não corrige achados.

Emite parecer aprovado ou reprovado, com evidências e, quando possível, problemas reproduzíveis. A reprovação bloqueia a conclusão até correção e revalidação.

Entrega o parecer e as evidências.

### Impeccable

Apoia o craft visual em incrementos de interface. Não substitui Architecture Review nem QA funcional. Não autoriza mudança de arquitetura nem ampliação de escopo.

A instalação e a integração do Impeccable não fazem parte deste documento e dependem de decisão futura do responsável. A ferramenta não está instalada por este processo.

## Fluxo de referência

1. Product Definition.
2. UX Flow / Design, quando aplicável.
3. Technical Design, quando aplicável.
4. Sprint Planning, quando for necessário organizar vários incrementos.
5. Architecture Review.
6. Aprovação explícita do responsável.
7. Implementação.
8. QA independente.
9. Correção e revalidação, se houver reprovação.
10. Atualização documental.
11. Revisão final do diff e do staging.
12. Commit isolado do incremento, feito pelo responsável depois da revisão do relatório e do diff.
13. Relatório final e autorização explícita para o próximo incremento.

O processo é proporcional à complexidade do incremento. Essa proporção não elimina os controles essenciais: escopo, autorização, validação, proteção do Git, relatório e bloqueio de avanço.

## Agentes validados

Os três agentes foram exercitados no Incremento 3. Architecture Review e QA não alteraram arquivos. Implementation, com escopo de não editar, apenas confirmou o HEAD. A autorização explícita do responsável continua obrigatória.

- O responsável aprova o plano antes da implementação.
- Depois da implementação, o responsável revisa o relatório e o diff antes do commit.
- O agente de implementação não declara aprovação independente de QA e não cria o commit.
- A restrição de somente leitura está no texto de Architecture Review e QA. Não há campo de permissão que impeça a escrita por configuração.

## Gates e bloqueios

O avanço para quando ocorre qualquer um destes fatos:

- Divergência material entre o repositório e o contexto confirmado.
- Alterações preexistentes que impeçam uma execução segura.
- Ausência de uma decisão reservada ao responsável.
- Escopo, critério de aceite ou fonte de verdade insuficientes.
- Architecture Review reprovada ou com condições pendentes.
- Build, teste ou outra validação obrigatória com falha.
- QA reprovado.
- Diff ou staging com arquivos alheios ao incremento.
- Inconsistência relevante entre código, documentação e resultado declarado.

Nesses casos, o responsável é informado com evidências e com a decisão ou a pergunta identificada. O gate não é contornado por iniciativa de quem executa.

Achados fora do escopo são relatados e não são corrigidos sem autorização.

## Etapas condicionais

- Product Definition se aplica a mudanças de propósito, conteúdo, funcionalidades ou regras do produto.
- UX Flow / Design se aplica a interface, navegação, conteúdo visual ou experiência de uso.
- Technical Design se aplica a mudanças estruturais, arquitetura, rotas, SSR, prerender, dependências ou organização técnica.
- Sprint Planning se aplica à organização de vários incrementos ou das dependências entre eles.
- Impeccable se aplica a incrementos visuais em que o responsável já tiver aprovado o uso.
- Correção e revalidação ocorrem somente depois de uma falha identificada, sem ampliar o escopo original. A correção volta ao QA.

Etapa condicional não dispensa autorização explícita, validação pertinente, revisão do diff nem proteção do Git.

## Documentação e fontes de verdade

- `package.json` prevalece para os scripts e os comandos definidos no projeto.
- O código e as configurações prevalecem para o comportamento técnico implementado.
- Este arquivo, `docs/operacao.md`, prevalece para o processo operacional.
- `docs/contrato-de-prompts.md` é a fonte de verdade da estrutura dos prompts GPT para o Cursor e deve respeitar este processo.
- `docs/README.md` é o índice. Ele deve ser atualizado quando a hierarquia ou o inventário documental mudar.

Se código e documentação divergirem, ninguém escolhe em silêncio qual lado corrigir. A divergência é registrada. A correção só segue se estiver autorizada no incremento atual. Dúvida de produto ou de arquitetura volta ao responsável.

## Política permanente de Git

Antes de editar:

- Verificar a branch, `git status` e os commits recentes.
- Identificar alterações preexistentes e não incorporá-las ao incremento.
- Confirmar os arquivos autorizados.

Antes do commit:

- Revisar `git diff` e executar `git diff --check`.
- Conferir o staging arquivo por arquivo.
- Não incluir alterações preexistentes nem arquivos fora do escopo.
- Não commitar se uma validação obrigatória falhar, se o staging estiver incorreto ou se houver bloqueio não resolvido.

Depois da validação:

- O agente de implementação não cria o commit. Prepara o diff, deixa o staging vazio e entrega o relatório.
- O responsável cria o commit isolado depois de revisar o relatório e o diff, quando o incremento produzir mudança versionada.
- Usar mensagem curta e descritiva, com prefixo adequado, como `docs:` ou `chore:`.
- Registrar no relatório os comandos executados, os resultados e as limitações.
- Não declarar como aprovada uma validação que não foi executada.

A autorização explícita do responsável continua obrigatória antes da implementação. Push, merge, rebase e troca de branch também exigem autorização explícita. Um commit local não autoriza o próximo incremento.

## Encerramento

Um incremento está concluído quando:

- O escopo autorizado foi cumprido.
- Os critérios de aceite foram verificados.
- As validações pertinentes foram executadas e relatadas.
- A documentação afetada foi atualizada, quando isso era necessário e estava autorizado.
- O diff e o staging foram revisados.
- O commit previsto foi criado pelo responsável, quando aplicável.
- O relatório final descreve o estado real do repositório.

Depois do relatório, o trabalho para até autorização explícita do próximo incremento.
