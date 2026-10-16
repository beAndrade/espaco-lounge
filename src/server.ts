import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine, isMainModule } from '@angular/ssr/node';
import express from 'express';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import bootstrap from './main.server';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');
const indexHtml = join(serverDistFolder, 'index.server.html');

const app = express();
const exactHostnamePattern =
  /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/;

// Sem NG_ALLOWED_HOSTS, o desenvolvimento local aceita somente localhost.
// Quando a variável existe, o CommonEngine instalado usa essa lista no lugar da do construtor.
// O hostname público entra só no ambiente de deploy, sem curinga, esquema ou porta.
validateAllowedHostsFromEnv();
const commonEngine = new CommonEngine({
  allowedHosts: ['localhost'],
});

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/**', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.get(
  '**',
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: 'index.html'
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.get('**', (req, res, next) => {
  const { protocol, originalUrl, baseUrl, headers } = req;

  commonEngine
    .render({
      bootstrap,
      documentFilePath: indexHtml,
      url: `${protocol}://${headers.host}${originalUrl}`,
      publicPath: browserDistFolder,
      providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
    })
    .then((html) => {
      if (html.includes('<app-not-found')) {
        res.status(404);
      }

      res.send(html);
    })
    .catch((err: unknown) => {
      if (isDisallowedHostnameError(err)) {
        res.status(400).type('text/plain; charset=utf-8').send('Bad Request');
        return;
      }

      next(err);
    });
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

export default app;

function validateAllowedHostsFromEnv(): void {
  const envValue = process.env['NG_ALLOWED_HOSTS'];
  if (!envValue) {
    return;
  }

  const tokens = envValue.split(',').map((token) => token.trim());
  if (tokens.length === 0 || tokens.some((token) => token.length === 0)) {
    throw new Error(
      'NG_ALLOWED_HOSTS está vazia ou contém um item vazio. Informe hostnames exatos separados por vírgula.',
    );
  }

  for (const token of tokens) {
    assertExactHostname(token);
  }
}

function assertExactHostname(token: string): void {
  if (
    token.includes('*') ||
    token.includes('://') ||
    token.includes(':') ||
    token.includes('/') ||
    token.includes('?') ||
    token.includes('#') ||
    token.includes('@') ||
    !exactHostnamePattern.test(token)
  ) {
    throw new Error(invalidHostnameMessage(token));
  }

  let parsed: URL;
  try {
    parsed = new URL(`http://${token}`);
  } catch {
    throw new Error(invalidHostnameMessage(token));
  }

  if (
    parsed.hostname !== token ||
    parsed.port !== '' ||
    parsed.pathname !== '/' ||
    parsed.search !== '' ||
    parsed.hash !== '' ||
    parsed.username !== '' ||
    parsed.password !== ''
  ) {
    throw new Error(invalidHostnameMessage(token));
  }
}

function invalidHostnameMessage(token: string): string {
  return `NG_ALLOWED_HOSTS contém um hostname inválido: "${token}". Use o hostname exato, sem esquema, porta ou curinga.`;
}

function isDisallowedHostnameError(err: unknown): err is Error {
  return err instanceof Error && /^URL with hostname ".+" is not allowed\.$/.test(err.message);
}
