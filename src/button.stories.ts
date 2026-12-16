import preview from '../.storybook/preview.js'
import Button from './button.vue'

const meta = preview.meta({
  title: 'Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    text: 'Button'
  }
})

export const Default = meta.story()
