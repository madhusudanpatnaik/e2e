import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default {
  tests: 'tests/**/*.e2e.ts',
  targets: [{ name: 'web', engine: web(), app: { url: 'http://127.0.0.1:4600', command: { executable: 'node', args: ['server.mjs'] } } }],
} satisfies E2EConfig;
