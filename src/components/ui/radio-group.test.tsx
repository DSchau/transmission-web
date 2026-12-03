import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RadioGroup, RadioGroupItem } from './radio-group'

function render() {
  return renderToStaticMarkup(
    <form>
      <RadioGroup value="a" aria-label="Choice">
        <RadioGroupItem value="a" aria-label="A" />
        <RadioGroupItem value="b" aria-label="B" />
      </RadioGroup>
    </form>,
  )
}

describe('RadioGroup', () => {
  it('renders themed radio buttons instead of native radio inputs', () => {
    const html = render()
    expect(html.match(/role="radio"/g)).toHaveLength(2)
    const nativeInputs = html.match(/<input[^>]*type="radio"[^>]*>/g) ?? []
    expect(nativeInputs).toHaveLength(2)
    for (const input of nativeInputs) {
      expect(input).toContain('aria-hidden="true"')
      expect(input).toContain('opacity:0')
    }
    expect(html).toContain('border-input')
    expect(html).toContain('data-[state=checked]:bg-primary')
  })

  it('marks only the selected item as checked and shows its indicator', () => {
    const html = render()
    const items = html.match(/<button[^>]*role="radio"[^>]*>.*?<\/button>/g) ?? []
    expect(items).toHaveLength(2)
    const [a, b] = items
    expect(a).toContain('aria-checked="true"')
    expect(a).toContain('data-state="checked"')
    expect(a).toContain('data-slot="radio-group-indicator"')
    expect(b).toContain('aria-checked="false"')
    expect(b).toContain('data-state="unchecked"')
    expect(b).not.toContain('data-slot="radio-group-indicator"')
  })
})
