import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // We set the third parameter to '' to load all env vars, allowing us to access VITE_API_KEY
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // This is the crucial part: it replaces 'process.env.API_KEY' in your code
      // with the actual value of VITE_API_KEY during the build process.
      'process.env.API_KEY': JSON.stringify(env.VITE_API_KEY)
    }
  };
});