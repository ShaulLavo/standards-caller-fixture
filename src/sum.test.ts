import { expect, test } from 'bun:test'
import { sum } from './sum.ts'

test('sum adds two numbers', () => {
  console.log('fixture check ran')
  expect(sum(2, 3)).toBe(5)
})
