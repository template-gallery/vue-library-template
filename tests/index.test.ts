import { expect, it } from 'vite-plus/test'
import { render } from 'vitest-browser-vue'

import { Button } from '../src/index.js'

it('button', async () => {
  const page = await render(Button, {
    props: {
      text: 'primary'
    }
  })
  expect(page.container.textContent).toMatchInlineSnapshot(`" my button type: primary count: 0"`)
  expect(page.container.innerHTML).toMatchInlineSnapshot(
    `"<button class="my-button"> my button<br> type: primary<br> count: 0</button>"`
  )
})
