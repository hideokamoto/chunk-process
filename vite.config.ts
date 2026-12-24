import { defineConfig } from 'vite'
import { copyFileSync } from 'fs'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'libs/index.ts'),
      name: 'ChunkProcess',
      fileName: (format) => (format === 'es' ? 'index.mjs' : 'index.cjs'),
      formats: ['cjs', 'es']
    },
    rollupOptions: {
      external: [],
      output: { exports: 'named' }
    },
    sourcemap: true,
    target: 'es2016'
  },
  plugins: [
    dts({
      include: ['libs/**/*.ts'],
      outDir: 'dist',
      // package.json has no "type": "module", so TypeScript reads index.d.ts as CommonJS types.
      // The "import" condition needs its own .d.mts next to index.mjs.
      afterBuild: () => {
        copyFileSync(resolve(__dirname, 'dist/index.d.ts'), resolve(__dirname, 'dist/index.d.mts'))
      }
    })
  ],
  test: {
    globals: true,
    environment: 'node',
    include: ['__tests__/**/*.{test,spec}.{ts,js}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html']
    }
  }
})
