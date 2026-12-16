// oxlint-disable-file import/no-default-export -- Storybook requires a default export
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/vue3-vite'

export default definePreview({
  addons: [addonDocs()]
})
