// oxlint-disable-file import/no-default-export -- Storybook requires a default export
import { defineMain } from '@storybook/vue3-vite/node'

export default defineMain({
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/vue3-vite'
})
