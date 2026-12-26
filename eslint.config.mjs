import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'src/**/*', 'api/**/*', 'scripts/**/*', 'server.ts', 'cloudflare-worker.ts']
  },
  firebaseRulesPlugin.configs['flat/recommended']
];
