import { describe, expect, it } from 'vitest'
import { formatStatus } from './format'

describe('formatStatus', () => {
  it('formats ok', () => {
    expect(formatStatus('ok')).toBe('OK')
  })

  it('handles empty value', () => {
    expect(formatStatus('')).toBe('unknown')
  })
})
