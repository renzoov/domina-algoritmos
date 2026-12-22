// Copia Pyodide (Python en el navegador) de node_modules a public/pyodide, que no se guarda en git.
import { cpSync, mkdirSync } from 'node:fs';

mkdirSync('public/pyodide', { recursive: true });
for (const f of ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'pyodide-lock.json', 'python_stdlib.zip']) {
  cpSync(`node_modules/pyodide/${f}`, `public/pyodide/${f}`);
}
console.log('✓ Pyodide copiado a public/pyodide');
