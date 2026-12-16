import { liangmi } from '@liangmi/vp-config'
import vue from '@vitejs/plugin-vue'
import { playwright } from '@vitest/browser-playwright'
import Vue from 'unplugin-vue/rolldown'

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
      // @ts-ignore
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      headless: true
    }
  }
})
