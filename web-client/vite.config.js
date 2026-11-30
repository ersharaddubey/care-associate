import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const sh = (file) => path.resolve(root, 'src/shims', file);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    esbuild: { loader: 'jsx', include: /src|mobile-app/, exclude: [] },
    optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' }, resolveExtensions: ['.web.js', '.web.jsx', '.js', '.jsx', '.mjs', '.json'] } },
    define: {
      __DEV__: JSON.stringify(mode !== 'production'),
      'process.env.EXPO_PUBLIC_API_URL': JSON.stringify(env.VITE_API_URL || 'https://server-beryl-three-35.vercel.app'),
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      extensions: ['.web.js', '.web.jsx', '.mjs', '.js', '.jsx', '.json'],
      alias: [
        { find: new RegExp('^react$'), replacement: path.resolve(root, 'node_modules/react/index.js') },
        { find: new RegExp('^react/jsx-runtime$'), replacement: path.resolve(root, 'node_modules/react/jsx-runtime.js') },
        { find: new RegExp('^react/jsx-dev-runtime$'), replacement: path.resolve(root, 'node_modules/react/jsx-dev-runtime.js') },
        { find: new RegExp('^react-dom$'), replacement: path.resolve(root, 'node_modules/react-dom/index.js') },
        { find: new RegExp('^react-native-svg$'), replacement: path.resolve(root, 'node_modules/react-native-svg') },
        { find: /^react-native$/, replacement: sh('react-native.js') },
        { find: '@react-native/assets-registry/registry', replacement: sh('assets-registry.js') },
        { find: 'expo-status-bar', replacement: sh('expo-status-bar.js') },
        { find: 'react-native-safe-area-context', replacement: sh('safe-area.js') },
        { find: 'expo-image-picker', replacement: sh('image-picker.js') },
        { find: '@react-native-async-storage/async-storage', replacement: sh('async-storage.js') },
        { find: 'expo-constants', replacement: sh('constants.js') },
        { find: 'expo-notifications', replacement: sh('notifications.js') },
        { find: 'expo-location', replacement: sh('location.js') },
        { find: 'expo-task-manager', replacement: sh('task-manager.js') },
        { find: 'react-native-cashfree-pg-sdk', replacement: sh('cashfree-sdk.js') },
        { find: 'cashfree-pg-api-contract', replacement: sh('cashfree-contract.js') },
      ],
    },
    server: { fs: { allow: [path.resolve(root, '..')] } },
  };
});