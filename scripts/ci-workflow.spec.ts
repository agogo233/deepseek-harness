import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(import.meta.dirname, '..')

describe('CI workflows', () => {
  it('keeps the fork Docker workflow as the only repository workflow', () => {
    const workflowDir = resolve(root, '.github/workflows')
    expect(readdirSync(workflowDir)).toEqual(['docker.yml'])

    const source = readFileSync(join(workflowDir, 'docker.yml'), 'utf8')
    expect(source).toContain('Dockerfile.DIY')
    expect(source).toContain('--push')
    expect(source).toContain('ghcr.io/${LOWER_NAME}:latest')
    expect(source).toContain('push:')
    expect(source).toContain('workflow_dispatch:')
  })
})
