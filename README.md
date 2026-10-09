# Espaço Lounge — Estúdio de Beleza

Site do Espaço Lounge Estúdio de Beleza. A presença institucional do estúdio e a área comercial do curso de Mega Hair ficam neste mesmo projeto. A rota do curso é `/curso-megahair`.

Aplicação Angular 19, com os comandos definidos em `package.json`.

## Documentação

O índice documental está em [docs/README.md](docs/README.md).

## Execução

```bash
npm start
```

Sobe o servidor de desenvolvimento em `http://localhost:4200/`.

## Validação

```bash
npm run build
```

Gera a compilação de produção, com prerender, em `dist/espaco-lounge`.

```bash
npm test
```

Executa os testes unitários com Karma.

```bash
npm run serve:ssr:espaco-lounge
```

Sobe o servidor SSR a partir de `dist/espaco-lounge`. Rode o build antes. A porta padrão é `4000`, ou o valor de `PORT`.
