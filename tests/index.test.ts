import { expect, it } from 'vite-plus/test'
import { render } from 'vitest-browser-vue'

import { Button } from '../src/index.js'

it('button', async () => {
  const page = await render(Button, {
    props: {
      text: 'primary'
    }
  })
  const button = page.container.querySelector('button')
  expect(button?.textContent).toBe('primary')
  expect(button?.className).toBe('hello')
})
