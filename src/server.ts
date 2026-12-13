import { createServer, Server } from 'http';
import { AddressInfo } from 'net';
import { createApplication } from './app';

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

const DEFAULT_SHUTDOWN_TIMEOUT_MS = 10_000;

export interface ServerOptions {
  port?: number;
  host?: string;
}

export interface RunningHttpServer {
  server: Server;
  port: number;
  host: string;
  url: string;
  close: () => Promise<void>;
}

export function parsePort(
  rawPort: string | undefined = process.env.PORT
): number {
  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 0 || port > 65_535) {
    throw new RangeError(
      `Invalid PORT value "${rawPort}". Expected an integer between 0 and 65535.`
    );
  }

  return port;
}

export function resolveHost(
  rawHost: string | undefined = process.env.HOST
): string {
  const host = rawHost?.trim();
  return host ? host : DEFAULT_HOST;
}

function displayHost(host: string): string {
  if (host === '0.0.0.0' || host === '::') {
    return 'localhost';
  }

  return host.includes(':') && !host.startsWith('[') ? `[${host}]` : host;
}

export async function startHttpServer(
  options: ServerOptions = {}
): Promise<RunningHttpServer> {
  const application = createApplication();
  const requestedPort = options.port ?? parsePort();
  const host = options.host ?? resolveHost();
  const server = createServer(application);

  server.keepAliveTimeout = 5_000;
  server.headersTimeout = 10_000;

  await new Promise<void>((resolve, reject) => {
    const handleError = (error: Error): void => {
      server.removeListener('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.removeListener('error', handleError);
      resolve();
    };

    server.once('error', handleError);
    server.once('listening', handleListening);
    server.listen(requestedPort, host);
  });

  const address = server.address() as AddressInfo | null;
  const port = address?.port ?? requestedPort;
  const url = `http://${displayHost(host)}:${port}`;

  let closePromise: Promise<void> | null = null;

  const close = (): Promise<void> => {
    if (closePromise !== null) {
      return closePromise;
    }

    closePromise = new Promise<void>((resolve, reject) => {
      if (!server.listening) {
        resolve();
        return;
      }

      server.close((error?: Error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });

    return closePromise;
  };

  console.log(`[catalog-api] HTTP server listening on ${url}`);

  return { server, port, host, url, close };
}

export function installGracefulShutdown(
  runtime: RunningHttpServer,
  timeoutMs: number = DEFAULT_SHUTDOWN_TIMEOUT_MS
): () => void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[catalog-api] ${signal} received; closing HTTP server`);

    const forceTimer = setTimeout(() => {
      console.error(
        '[catalog-api] graceful shutdown timed out; closing remaining connections'
      );
      runtime.server.closeAllConnections();
      process.exitCode = 1;
    }, timeoutMs);

    forceTimer.unref();

    runtime
      .close()
      .then(() => {
        clearTimeout(forceTimer);
        console.log('[catalog-api] HTTP server stopped');
      })
      .catch((error: unknown) => {
        clearTimeout(forceTimer);
        console.error('[catalog-api] failed to stop HTTP server', error);
        process.exitCode = 1;
      });
  };

  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);

  return () => {
    process.removeListener('SIGINT', shutdown);
    process.removeListener('SIGTERM', shutdown);
  };
}

export async function runHttpServer(
  options: ServerOptions = {}
): Promise<RunningHttpServer> {
  const runtime = await startHttpServer(options);
  installGracefulShutdown(runtime);
  return runtime;
}

if (require.main === module) {
  runHttpServer().catch((error: unknown) => {
    console.error('[catalog-api] failed to start HTTP server', error);
    process.exitCode = 1;
  });
}

export default runHttpServer;