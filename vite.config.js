import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    build: {
        // `dist/` contains a legacy read-only project junction, so keep generated
        // client artifacts isolated from source repositories.
        outDir: 'build',
        emptyOutDir: true,
    },
    server: {
        host: '0.0.0.0',
        port: 3000,
    },
});
