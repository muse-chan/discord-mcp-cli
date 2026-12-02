import { describe, expect, it } from 'vitest'
import { restBaseUrl } from './rest-base-url'

describe('restBaseUrl', () => {
  it('puts the API version in the path', () => {
    expect(restBaseUrl(10)).toBe('https://discord.com/api/v10')
    expect(restBaseUrl(9)).toBe('https://discord.com/api/v9')
  })
})
