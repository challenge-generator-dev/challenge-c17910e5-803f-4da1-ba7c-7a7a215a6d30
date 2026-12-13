import { runHttpServer, startHttpServer } from './server';
import type { RunningHttpServer, ServerOptions } from './server';

export interface BootstrapOptions extends ServerOptions {
  handleProcessSignals?: boolean;
}

export { createApplication, createApp, app } from './app';
export {
  DEFAULT_HOST,
  DEFAULT_PORT,
  installGracefulShutdown,
  parsePort,
  resolveHost,
  runHttpServer,
  startHttpServer,
} from './server';

export function formatStartupError(error: unknown): string {
  if (error instanceof Error) {
    return error.stack ?? `${error.name}: ${error.message}`;
  }

  return String(error);
}

export async function bootstrap(
  options: BootstrapOptions = {}
): Promise<RunningHttpServer> {
  const { handleProcessSignals = true, ...serverOptions } = options;

  if (handleProcessSignals) {
    return runHttpServer(serverOptions);
  }

  return startHttpServer(serverOptions);
}

if (require.main === module) {
  bootstrap().catch((error: unknown) => {
    console.error(
      `[catalog-api] startup failed: ${formatStartupError(error)}`
    );
    process.exitCode = 1;
  });
}

export default bootstrap;