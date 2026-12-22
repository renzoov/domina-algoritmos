// Verifica el código de los algoritmos (src/algoritmos/<algoritmo>/{codigo,libreria}) en los 9 lenguajes.
//
//   npm run ejemplos                 ejecuta lo nuevo o cambiado y compara su salida con salida.txt
//   npm run ejemplos -- --todos      vuelve a ejecutar todo
//   npm run ejemplos -- --solo=go    solo un lenguaje (se puede repetir: --solo=go,rust)
//   node herramientas/ejemplos.mjs --comprobar
//                                    no ejecuta nada (lo usa la compilación, también en Cloudflare): falla
//                                    si falta un lenguaje o una marca, o si algo cambió sin verificarse
//
// Hace falta tener instalados los lenguajes; C++ se compila en Docker. Lo verificado queda en
// src/algoritmos/verificados.json con su huella y la versión del lenguaje.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';

const RAIZ = 'src/algoritmos';
const REGISTRO = join(RAIZ, 'verificados.json');
const CACHE = resolve('.cache/ejemplos');
const IMAGEN = 'domina-algoritmos-cpp';
const A_LA_VEZ = 3;

const args = process.argv.slice(2);
const comprobar = args.includes('--comprobar');
const todos = args.includes('--todos');
const solo = args.find((a) => a.startsWith('--solo='))?.slice(7).split(',');

const leer = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const limpia = (t) => t.replace(/\r\n/g, '\n').trimEnd();

/** Ejecuta un programa y devuelve su salida; con otro código de salida o pasado el tiempo, falla */
const corre = (programa, argumentos, { entrada = '', cwd } = {}) => new Promise((bien, mal) => {
  const p = execFile(programa, argumentos, { cwd, timeout: 180_000, maxBuffer: 16 * 1024 * 1024 }, (error, stdout, stderr) =>
    (error ? mal(new Error(`${programa}: ${stderr || stdout || error.message}`)) : bien(stdout)));
  p.stdin.on('error', () => {});
  p.stdin.end(entrada);
});

const exe = process.platform === 'win32' ? '.exe' : '';
/** Cada lenguaje: su extensión, cómo se ejecuta (f: archivo, d: carpeta de trabajo) y cómo se averigua su versión */
const LENGUAJES = {
  python: { ext: '.py', corre: (f, d, entrada) => corre('python', [f], { entrada }), version: () => corre('python', ['--version']) },
  javascript: { ext: '.js', corre: (f, d, entrada) => corre('node', [f], { entrada }), version: () => corre('node', ['--version']) },
  typescript: { ext: '.ts', corre: (f, d, entrada) => corre('node', [f], { entrada }), version: () => corre('node', ['node_modules/typescript/bin/tsc', '--version']) },
  java: { ext: '.java', corre: (f, d, entrada) => corre('java', [f], { entrada }), version: () => corre('java', ['--version']) },
  csharp: { ext: '.cs', corre: (f, d, entrada) => corre('dotnet', ['run', f], { entrada, cwd: d }), version: () => corre('dotnet', ['--version']) },
  go: { ext: '.go', corre: (f, d, entrada) => corre('go', ['run', f], { entrada }), version: () => corre('go', ['version']) },
  rust: {
    ext: '.rs', version: () => corre('rustc', ['--version']),
    corre: async (f, d, entrada) => { const s = join(d, `programa${exe}`); await corre('rustc', ['--edition=2024', '-o', s, f]); return corre(s, [], { entrada }); },
  },
  cpp: {
    ext: '.cpp', version: () => corre('docker', ['run', '--rm', IMAGEN, 'g++', '--version']),
    prepara: () => corre('docker', ['build', '-q', '-t', IMAGEN, 'herramientas/cpp']),
    corre: (f, d, entrada) => corre('docker', ['run', '--rm', '-i', '--network=none', '-v', `${d}:/fuente:ro`, IMAGEN, 'sh', '-c', `g++ -std=c++20 -Wall -Wextra -Werror -o /tmp/p /fuente/${basename(f)} && /tmp/p`], { entrada }),
  },
  php: { ext: '.php', corre: (f, d, entrada) => corre('php', [f], { entrada }), version: () => corre('php', ['--version']) },
};
const porExtension = Object.fromEntries(Object.entries(LENGUAJES).map(([l, x]) => [x.ext, l]));

const errores = [];
const programas = [];
for (const alg of readdirSync(RAIZ, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)) {
  const base = join(RAIZ, alg);
  const { MARCAS } = await import(`../${RAIZ}/${alg}/motor.ts`);
  const entrada = leer(join(base, 'entrada.txt'));
  const salida = limpia(leer(join(base, 'salida.txt')));
  for (const variante of ['codigo', 'libreria']) {
    const carpeta = join(base, variante);
    if (!existsSync(carpeta)) continue;
    const vistos = new Set();
    for (const nombre of readdirSync(carpeta)) {
      const lenguaje = porExtension[extname(nombre)];
      const id = `${alg}/${variante}/${lenguaje}`;
      if (!lenguaje) { errores.push(`${join(carpeta, nombre)}: extensión desconocida`); continue; }
      vistos.add(lenguaje);
      const codigo = leer(join(carpeta, nombre));
      if (!/@mostrar\n[\s\S]+@fin/.test(codigo)) errores.push(`${id}: faltan @mostrar y @fin`);
      if (variante === 'codigo') {
        const marcas = [...codigo.matchAll(/@paso (\w+)/g)].map((m) => m[1]);
        for (const m of MARCAS) if (!marcas.includes(m)) errores.push(`${id}: falta la marca «@paso ${m}»`);
        for (const m of marcas) if (!MARCAS.includes(m)) errores.push(`${id}: la marca «@paso ${m}» no existe en el motor`);
      }
      programas.push({ id, lenguaje, nombre, archivo: resolve(carpeta, nombre), entrada, salida, huella: createHash('sha256').update(JSON.stringify([codigo, entrada, salida])).digest('hex') });
    }
    if (variante === 'codigo') for (const l of Object.keys(LENGUAJES)) if (!vistos.has(l)) errores.push(`${alg}: falta el código en ${l}`);
  }
}
const falla = (titulo, lista) => { console.error(`✗ ${titulo}\n${lista.map((x) => `  - ${x}`).join('\n')}`); process.exit(1); };
if (errores.length) falla('El código de los algoritmos no está completo:', errores);

const registro = existsSync(REGISTRO) ? JSON.parse(leer(REGISTRO)) : { versiones: {}, programas: {} };
const pendientes = programas.filter((p) => (todos || registro.programas[p.id] !== p.huella) && (!solo || solo.includes(p.lenguaje)));

if (comprobar) {
  if (pendientes.length) falla('Hay código sin verificar: ejecuta «npm run ejemplos».', pendientes.map((p) => p.id));
  console.log(`✓ ${programas.length} programas verificados`);
  process.exit(0);
}

const usados = [...new Set(pendientes.map((p) => p.lenguaje))];
await Promise.all(usados.map(async (l) => {
  await LENGUAJES[l].prepara?.();
  registro.versiones[l] = (await LENGUAJES[l].version()).match(/\d+(\.\d+)+/)[0];
}));

const fallos = [];
const cola = [...pendientes];
await Promise.all(Array.from({ length: A_LA_VEZ }, async () => {
  for (let p = cola.shift(); p; p = cola.shift()) {
    const inicio = Date.now();
    try {
      // Se ejecuta una copia fuera de src, para que los compiladores no dejen archivos en el proyecto
      const carpeta = join(CACHE, p.id);
      mkdirSync(carpeta, { recursive: true });
      const copia = join(carpeta, p.nombre);
      cpSync(p.archivo, copia);
      const real = limpia(await LENGUAJES[p.lenguaje].corre(copia, carpeta, p.entrada));
      if (real !== p.salida) throw new Error(`salida distinta.\nEsperada:\n${p.salida}\nReal:\n${real}`);
      registro.programas[p.id] = p.huella;
      console.log(`✓ ${p.id} (${((Date.now() - inicio) / 1000).toFixed(1)} s)`);
    } catch (e) {
      delete registro.programas[p.id];
      fallos.push(`${p.id}: ${e.message}`);
    }
  }
}));

const existen = new Set(programas.map((p) => p.id));
const orden = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
registro.programas = orden(Object.fromEntries(Object.entries(registro.programas).filter(([id]) => existen.has(id))));
registro.versiones = orden(registro.versiones);
writeFileSync(REGISTRO, `${JSON.stringify(registro, null, 2)}\n`);
if (fallos.length) falla('No pasaron la verificación:', fallos);
console.log(`✓ ${pendientes.length} programas ejecutados; ${programas.length} en total`);
