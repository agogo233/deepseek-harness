import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { expect, it, onTestFinished } from 'vitest'

const root = resolve(import.meta.dirname, '..')
const script = join(root, 'scripts/deploy-dsh-runtime.ts')

function runDryRun(out: string): string {
  const result = spawnSync(process.execPath, ['--import', 'tsx/esm', script, '--out', out, '--dry-run', '--no-restore-dev'], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, CI: 'true' },
  })
  expect(result.status, result.stderr).toBe(0)
  return result.stdout
}

function temporaryDir(): string {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-deploy-dry-run-'))
  onTestFinished(() => { rmSync(dir, { recursive: true, force: true }) })
  return dir
}

it('dry-run does not create output or run payload steps', () => {
  const dir = temporaryDir()
  const out = join(dir, 'out')
  const stdout = runDryRun(out)

  expect(existsSync(out)).toBe(false)
  expect(stdout).toContain('[dry-run] deploy:')
  expect(stdout).not.toContain('deploy-dsh-runtime: deploy:')
  expect(stdout).not.toContain('[dry-run] copy')
  expect(stdout).not.toContain('[dry-run] rm')
  expect(stdout).not.toContain('payload validated')
  expect(stdout).toContain('payload steps skipped')
})

it('dry-run leaves an existing output directory unchanged', () => {
  const dir = temporaryDir()
  const out = join(dir, 'out')
  mkdirSync(out)
  const sentinel = join(out, 'sentinel.txt')
  writeFileSync(sentinel, 'keep')
  mkdirSync(join(out, 'nested'))
  writeFileSync(join(out, 'nested', 'other.txt'), 'also keep')

  runDryRun(out)

  expect(readdirSync(out).sort()).toEqual(['nested', 'sentinel.txt'])
  expect(readFileSync(sentinel, 'utf8')).toBe('keep')
  expect(readFileSync(join(out, 'nested', 'other.txt'), 'utf8')).toBe('also keep')
})
