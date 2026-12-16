import { liangmi } from '@liangmi/vp-config'
import vue from '@vitejs/plugin-vue'
import Vue from 'unplugin-vue/rolldown'
import { playwright } from 'vite-plus/test/browser-playwright'

export default liangmi({
  plugins: [vue()],
  pack: {
    format: ['esm', 'cjs'],
    fixedExtension: false,
    attw: {
      excludeEntrypoints: ['./style.css']
    },
    publint: true,
    sourcemap: true,
    target: 'es2015',
    unused: true,
    dts: {
      generator: 'tsc',
      tsc: {
        vue: true
      }
    },
    deps: {
      onlyBundle: false
    },
    plugins: [Vue({ isProduction: true })]
  },
  test: {
    root: '.',
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      headless: true
    }
  }
})
