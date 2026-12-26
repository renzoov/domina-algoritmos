// Comprueba los proyectos de src/proyectos: las soluciones pasan todas las pruebas y el punto de partida arranca en los 8 lenguajes.
//
//   npm run proyectos                  ejecuta lo nuevo o cambiado
//   npm run proyectos -- proyecto-1    solo ese proyecto
//   node herramientas/proyectos.mjs --comprobar   no ejecuta nada: falla si algo cambió sin verificarse
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PROGRAMA, base, entrada, salida } from '../src/proyectos/base.ts';

const RAIZ = 'src/proyectos', REGISTRO = join(RAIZ, 'verificados.json'), CACHE = resolve('.cache/proyectos'), CON_SOLUCION = Object.keys(PROGRAMA);
const args = process.argv.slice(2), comprobar = args.includes('--comprobar'), solo = args.filter((a) => !a.startsWith('--'));
const leer = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n'), limpia = (t) => t.replace(/\r\n/g, '\n').trimEnd();
const corre = (p, a, { dentro = '', cwd } = {}) => new Promise((bien, mal) => {
  const h = execFile(p, a, { cwd, timeout: 120_000, maxBuffer: 64 * 1024 * 1024, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }, (e, so, se) => (e ? mal(new Error(se || so || e.message)) : bien(so)));
  h.stdin.on('error', () => {}); h.stdin.end(dentro);
});
const exe = process.platform === 'win32' ? '.exe' : '';
const COMO = { python: ['python'], javascript: ['node'], typescript: ['node'], java: ['java', '-Dstdout.encoding=UTF-8'], csharp: ['dotnet', 'run'], php: ['php'] };
const VERSION = { python: ['python', ['--version']], javascript: ['node', ['--version']], csharp: ['dotnet', ['--version']], go: ['go', ['version']], rust: ['rustc', ['--version']], php: ['php', ['--version']], typescript: ['node', ['node_modules/typescript/bin/tsc', '--version']], java: ['java', ['--version']] };

const registro = existsSync(REGISTRO) ? JSON.parse(leer(REGISTRO)) : { versiones: {}, programas: {} };
const tareas = [], errores = [], existen = new Set();
for (const id of readdirSync(RAIZ, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)) {
  const p = JSON.parse(leer(join(RAIZ, id, 'proyecto.json')));
  const pruebas = readdirSync(join(RAIZ, id, 'pruebas')).map((f) => [f, leer(join(RAIZ, id, 'pruebas', f))]);
  const extra = join(RAIZ, id, 'extra'), conExtra = existsSync(extra) ? readdirSync(extra).map((f) => leer(join(extra, f))) : [];
  for (const l of Object.keys(PROGRAMA)) {
    const conocidas = new Set(p.ordenes.map((o) => o.nombre));
    for (const [f, t] of pruebas) for (const x of entrada(t).split('\n')) if (x.trim() && !conocidas.has(x.trim().split(/\s+/)[0])) errores.push(`${id}/${f}: orden desconocida «${x}»`);
    const pon = (tipo, codigo, casos) => { const clave = `${id}/${tipo}/${l}`; existen.add(clave); tareas.push({ clave, id, l, codigo, casos, huella: createHash('sha256').update(JSON.stringify([codigo, casos, ...(tipo === 'solucion' ? conExtra : [])])).digest('hex') }); };
    pon('base', base(l, p), [['arranca', p.ordenes.map((o) => o.nombre).join('\n') + '\n', p.ordenes.map((o) => `falta: ${o.nombre}`).join('\n')]]);
    const s = join(RAIZ, id, 'solucion', PROGRAMA[l].archivo);
    if (existsSync(s)) pon('solucion', leer(s), pruebas.map(([f, t]) => [f, entrada(t), salida(t)])); else if (CON_SOLUCION.includes(l)) errores.push(`${id}: falta la solución en ${l}`);
  }
}
const falla = (t, xs) => { console.error(`✗ ${t}\n${xs.map((x) => `  - ${x}`).join('\n')}`); process.exit(1); };
if (errores.length) falla('Los proyectos no están completos:', [...new Set(errores)]);
const pendientes = tareas.filter((t) => registro.programas[t.clave] !== t.huella && (!solo.length || solo.includes(t.id)));
if (comprobar) { if (pendientes.length) falla('Proyectos sin verificar: ejecuta «npm run proyectos».', pendientes.map((t) => t.clave)); console.log(`✓ ${tareas.length} programas de proyectos verificados`); process.exit(0); }

const fallos = [], cola = [...pendientes];
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let t = cola.shift(); t; t = cola.shift()) {
    try {
      const d = join(CACHE, t.clave), f = join(d, PROGRAMA[t.l].archivo);
      mkdirSync(d, { recursive: true }); writeFileSync(f, t.codigo);
      if (existsSync(join(RAIZ, t.id, 'extra'))) cpSync(join(RAIZ, t.id, 'extra'), join(d, 'extra'), { recursive: true });
      let orden = COMO[t.l] && [...COMO[t.l], f];
      if (t.l === 'go') { orden = [join(d, `principal${exe}`)]; await corre('go', ['build', '-o', orden[0], f]); }
      if (t.l === 'rust') { orden = [join(d, `principal${exe}`)]; await corre('rustc', ['--edition=2024', '-O', '-o', orden[0], f]); }
      for (const [caso, dentro, espera] of t.casos) {
        const real = limpia(await corre(orden[0], orden.slice(1), { dentro, cwd: d })).split('\n'), bien = limpia(espera).split('\n'), i = Array.from({ length: Math.max(real.length, bien.length) }, (_, k) => k).find((k) => real[k] !== bien[k]);
        if (i !== undefined) throw new Error(`${caso}, línea ${i + 1} de la salida\n      esperaba [${bien[i]}]\n      sale     [${real[i]}]`);
      }
      registro.programas[t.clave] = t.huella;
    } catch (e) { delete registro.programas[t.clave]; fallos.push(`${t.clave}: ${e.message.slice(0, 700)}`); }
  }
}));
for (const l of CON_SOLUCION) registro.versiones[l] = (await corre(...VERSION[l])).match(/\d+(\.\d+)+/)[0];
registro.programas = Object.fromEntries(Object.entries(registro.programas).filter(([k]) => existen.has(k)).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync(REGISTRO, `${JSON.stringify(registro, null, 2)}\n`);
if (fallos.length) falla('No pasaron:', fallos);
console.log(`✓ ${pendientes.length} programas de proyectos ejecutados; ${tareas.length} en total`);
