import type { DefineComponent } from 'vue'

import preview from '../.storybook/preview.js'
import Button from './button.vue'

const meta = preview.meta({
  title: 'Button',
  component: Button as DefineComponent<{ text: string }>,
  tags: ['autodocs'],
  args: {
    text: 'Button'
  }
})

export const Default = meta.story()
