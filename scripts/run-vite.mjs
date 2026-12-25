#!/usr/bin/env node
/**
 * Runs the local Vite CLI, retrying with Rolldown's WebAssembly binding when the
 * native one cannot execute on this CPU.
 *
 * Vite 8 bundles with Rolldown, whose prebuilt native binaries are compiled for
 * modern x86-64 CPUs. On older silicon, and inside VMs that do not pass AVX2
 * through, loading that binary dies with SIGILL ("Illegal instruction (core
 * dumped)") before any bundling starts. The WASM binding ships the same Rust
 * code compiled to WebAssembly, so it produces identical output, just slower.
 */
import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
const viteBin = path.join(
  path.dirname(require.resolve('vite/package.json')),
  'bin/vite.js',
)
const args = process.argv.slice(2)

const run = (env = {}) =>
  new Promise((resolve) => {
    const child = spawn(process.execPath, [viteBin, ...args], {
      stdio: 'inherit',
      env: { ...process.env, ...env },
    })
    child.on('error', (error) => resolve({ code: 1, signal: null, error }))
    child.on('exit', (code, signal) => resolve({ code, signal }))
  })

const interrupted = (result) =>
  result.signal === 'SIGINT' || result.signal === 'SIGTERM'

// NODE_NO_WARNINGS hides Node's "WASI is experimental" notices on the fallback.
const native = await run({ NODE_NO_WARNINGS: '1' })
if (native.code === 0 || interrupted(native)) {
  process.exit(native.code ?? 0)
}

// 132 is the exit status shells report for a SIGILL death.
const cpuCrash = native.signal === 'SIGILL' || native.code === 132
if (!cpuCrash) process.exit(native.code ?? 1)

let hasWasmBinding = true
try {
  require.resolve('@rolldown/binding-wasm32-wasi')
} catch {
  hasWasmBinding = false
}

if (!hasWasmBinding) {
  console.error(
    '\nThe native bundler exited with an illegal-instruction crash, which usually\n' +
      'means this CPU is missing instructions the prebuilt binary was compiled for.\n' +
      'Install the WebAssembly fallback and retry:\n\n' +
      '  npm install --save-dev @rolldown/binding-wasm32-wasi\n',
  )
  process.exit(native.code ?? 1)
}

console.error('\nNative bundler not supported on this CPU — using the WebAssembly build.\n')

const fallback = await run({ NAPI_RS_FORCE_WASI: 'true', NODE_NO_WARNINGS: '1' })
process.exit(interrupted(fallback) ? 0 : (fallback.code ?? 1))
