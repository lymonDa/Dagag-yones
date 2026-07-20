import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
export default defineConfig(function () {
    var basePath = process.env.VITE_BASE_PATH || '/';
    return {
        plugins: [react()],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src'),
            },
        },
        define: {
            __BASE_PATH__: JSON.stringify(basePath),
        },
        server: {
            host: '0.0.0.0',
            port: 5173,
        },
    };
});
