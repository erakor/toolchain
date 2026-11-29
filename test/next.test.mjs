import assert from 'node:assert/strict'
import { test } from 'node:test'

import { diagnostics } from './lib/oxlint.mjs'

test('next.json runs the Next.js rules alongside the React baseline', () => {
  assert.deepEqual(diagnostics('next', 'next'), [
    'app/page.tsx:5 Error no-img-element',
    'app/page.tsx:6 Error no-html-link-for-pages',
    'app/page.tsx:7 Error no-sync-scripts',
  ])
})

test('next.json turns on both secret-env rules', () => {
  assert.deepEqual(diagnostics('next', 'secret-env'), [
    'app/page.tsx:2 Error no-public-secret',
    'next.config.mjs:1 Error no-secret-in-config-env',
  ])
})
