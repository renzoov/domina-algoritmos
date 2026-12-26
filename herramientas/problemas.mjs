// Verifica las soluciones del banco (src/problemas/soluciones/<problema>.txt) en los 8 lenguajes, con las mismas
// pruebas que usa la página (src/ejercicios/<problema>.ts).
//
//   npm run problemas                  ejecuta lo nuevo o cambiado
//   npm run problemas -- --todos       vuelve a ejecutar todo
//   npm run problemas -- --solo=go     solo un lenguaje (--solo=go,rust)
//   npm run problemas -- --de=agua-atrapada,horizonte
//   node herramientas/problemas.mjs --comprobar    no ejecuta nada: falla si falta un lenguaje o algo sin verificar
//
// Por lenguaje se arma un solo programa con todas las soluciones, para compilar una vez. Cada solución va aislada en su
// módulo, clase o paquete. Lo verificado queda en src/problemas/verificados.json.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { join, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const RAIZ = 'src/problemas/soluciones', REGISTRO = 'src/problemas/verificados.json', CACHE = resolve('.cache/problemas');
const IDS = ['python', 'javascript', 'typescript', 'java', 'csharp', 'go', 'rust', 'php'];
const args = process.argv.slice(2), opcion = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3).split(',');
const comprobar = args.includes('--comprobar'), todos = args.includes('--todos'), solo = opcion('solo'), de = opcion('de');
const leer = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const falla = (titulo, lista) => { console.error(`✗ ${titulo}\n${lista.map((x) => `  - ${x}`).join('\n')}`); process.exit(1); };
const corre = (programa, argumentos, cwd = CACHE) => new Promise((bien) => {
  execFile(programa, argumentos, { cwd, timeout: 240_000, maxBuffer: 64 * 1024 * 1024 }, (error, stdout, stderr) => bien({ stdout, error: error ? stderr || error.message : '' }));
});

// ——— Tipos: de la firma en TypeScript a cada lenguaje ———
const parte = (t, corte) => { const s = ['']; let n = 0; for (const c of t) { if ('([{<'.includes(c)) n++; if (')]}>'.includes(c)) n--; if (c === corte && !n) s.push(''); else s[s.length - 1] += c; } return s.map((x) => x.trim()); };
/** número: 'n', quizá número: 'n?', texto: 's', booleano: 'b', lista: [tipo]. Las parejas se tratan como listas */
function tipo(t) {
  t = t.trim();
  if (t.endsWith('[]')) return [tipo(t.slice(0, -2))];
  if (/^\(.*\)$/.test(t)) return tipo(t.slice(1, -1));
  if (/^\[.*\]$/.test(t)) return [tipo(parte(t.slice(1, -1), ',')[0])];
  if (/^number \| null$/.test(t)) return 'n?';
  const x = { number: 'n', string: 's', boolean: 'b' }[t];
  if (!x) throw new Error(`Tipo que no conozco: ${t}`);
  return x;
}
const NOMBRES = { java: { n: 'int', 'n?': 'Integer', s: 'String', b: 'boolean' }, csharp: { n: 'int', 'n?': 'int?', s: 'string', b: 'bool' }, go: { n: 'int', 'n?': '*int', s: 'string', b: 'bool' } };
const nombra = (l, t) => (Array.isArray(t) ? (l === 'go' ? `[]${nombra(l, t[0])}` : `${nombra(l, t[0])}[]`) : NOMBRES[l][t]);
function literal(l, t, v) {
  if (Array.isArray(t)) { const xs = v.map((x) => literal(l, t[0], x)).join(', '); return l === 'rust' ? `vec![${xs}]` : l === 'go' ? `${nombra(l, t)}{${xs}}` : `new ${nombra(l, t)}{${xs}}`; }
  if (t === 'N') return { java: `${v}L`, csharp: `${v}L`, go: `${v}`, rust: `${v}i64` }[l];
  if (typeof v === 'number' && (!Number.isInteger(v) || Math.abs(v) > 2 ** 31 - 1)) throw new Error(`No cabe en un entero: ${v}`);
  if (t === 'n?') return v === null ? { java: 'null', csharp: 'null', go: 'nil', rust: 'None' }[l] : { java: `${v}`, csharp: `${v}`, go: `apoyo.E(${v})`, rust: `Some(${v})` }[l];
  return JSON.stringify(v);
}
const serpiente = (n) => n.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
const funcion = (l, n) => (l === 'rust' ? serpiente(n) : l === 'csharp' ? n[0].toUpperCase() + n.slice(1) : n);

// ——— Qué hay ———
const errores = [], programas = [];
for (const f of readdirSync(RAIZ).filter((x) => x.endsWith('.txt'))) {
  const id = f.slice(0, -4), partes = Object.fromEntries(leer(join(RAIZ, f)).split(/^%% /m).slice(1).map((b) => [b.slice(0, b.indexOf('\n')).trim(), b.slice(b.indexOf('\n') + 1).trimEnd()]));
  for (const l of IDS) if (!partes[l]) errores.push(`${id}: falta ${l}`);
  for (const l of Object.keys(partes)) if (!IDS.includes(l)) errores.push(`${id}: no conozco el lenguaje «${l}»`);
  const e = (await import(`../src/ejercicios/${id}.ts`)).default, ts = e.enPagina.typescript;
  const firma = ts.plantilla.slice(ts.plantilla.indexOf(`function ${ts.funcion}(`) + ts.funcion.length + 10);
  let n = 0, fin = 0; for (; fin < firma.length; fin++) { if ('([{'.includes(firma[fin])) n++; if (')]}'.includes(firma[fin]) && n-- === 0) break; }
  const tipos = parte(firma.slice(0, fin), ',').map((x) => tipo(x.slice(x.indexOf(':') + 1)));
  // Un número que no cabe en 32 bits pide el entero largo
  tipos.forEach((t, i) => { if (t === 'n' && e.pruebas.some((x) => Math.abs(x.argumentos[i]) > 2 ** 31 - 1)) tipos[i] = 'N'; });
  for (const l of IDS) if (partes[l]) programas.push({ id, l, codigo: partes[l], e, tipos, huella: createHash('sha256').update(JSON.stringify([partes[l], e.pruebas, ts.funcion, tipos])).digest('hex') });
}
if (errores.length) falla('Las soluciones del banco no están completas:', errores);
const registro = existsSync(REGISTRO) ? JSON.parse(leer(REGISTRO)) : {};
const pendientes = programas.filter((p) => (todos || registro[`${p.id}/${p.l}`] !== p.huella) && (!solo || solo.includes(p.l)) && (!de || de.includes(p.id)));
if (comprobar) {
  if (pendientes.length) falla('Hay soluciones sin verificar: ejecuta «npm run problemas».', pendientes.map((p) => `${p.id}/${p.l}`));
  console.log(`✓ ${programas.length} soluciones del banco verificadas`);
  process.exit(0);
}

// ——— Un programa por lenguaje. Cada prueba escribe una línea: problema, número de prueba y resultado en JSON ———
const llamadas = (p, hace) => p.e.pruebas.map((x, i) => hace(x.argumentos.map((v, j) => literal(p.l, p.tipos[j], v)), i)).join('\n');
const escribe = (carpeta, archivos) => { rmSync(carpeta, { recursive: true, force: true }); for (const [f, t] of Object.entries(archivos)) { const d = join(carpeta, f); mkdirSync(join(d, '..'), { recursive: true }); writeFileSync(d, t); } };
/** Separa las líneas de «import» o «using», que van al principio del archivo */
const arriba = (codigo, re) => [codigo.split('\n').filter((x) => re.test(x)), codigo.split('\n').filter((x) => !re.test(x)).join('\n')];
const junta = (ps, re) => [...new Set(ps.flatMap((p) => arriba(p.codigo, re)[0]))].join('\n');

const ARMA = {
  python(ps, d) {
    escribe(d, { 'p.py': `import json, traceback\nfor p in json.load(open(${JSON.stringify(join(d, 'p.json'))}, encoding="utf-8")):\n    for i, a in enumerate(p["a"]):\n        try:\n            g = {"__name__": "x"}\n            exec(compile(p["c"], p["id"], "exec"), g)\n            print(p["id"], i, json.dumps(g[p["f"]](*a), allow_nan=False), sep="\\t", flush=True)\n        except Exception as e:\n            print(p["id"], i, "!" + traceback.format_exc().replace("\\n", " / "), sep="\\t", flush=True)\n`, 'p.json': JSON.stringify(ps.map((p) => ({ id: p.id, c: p.codigo, f: p.e.enPagina.python.funcion, a: p.e.pruebas.map((x) => x.argumentos) }))) });
    return () => corre('python', [join(d, 'p.py')]);
  },
  javascript(ps, d) {
    escribe(d, { 'p.mjs': ps.map((p) => `{ const f = new Function(${JSON.stringify(`"use strict";${p.l === 'typescript' ? stripTypeScriptTypes(p.codigo) : p.codigo}\nreturn ${p.e.enPagina.javascript.funcion}`)})(); ${JSON.stringify(p.e.pruebas.map((x) => x.argumentos))}.forEach((a, i) => { let r; try { r = JSON.stringify(f(...a)); } catch (e) { r = '!' + e; } console.log(['${p.id}', i, r].join('\\t')); }); }`).join('\n') });
    return () => corre('node', [join(d, 'p.mjs')]);
  },
  typescript(ps, d) {
    const js = ARMA.javascript(ps, d);
    for (const p of ps) writeFileSync(join(d, `${p.id}.ts`), `${p.codigo}\nexport { ${p.e.enPagina.typescript.funcion} };\n`);
    return async () => { const [t, r] = [await corre('node', [resolve('node_modules/typescript/bin/tsc'), '--noEmit', '--strict', '--target', 'es2024', '--lib', 'es2024', '--module', 'esnext', '--skipLibCheck', '--ignoreConfig', ...ps.map((p) => `${p.id}.ts`)], d), await js()]; return { stdout: r.stdout, error: t.error ? `${t.stdout}${t.error}` : r.error }; };
  },
  java(ps, d) {
    const una = (p, k) => `class P${k} {\n${arriba(p.codigo, /^import /)[1]}\nstatic void prueba() {\n${llamadas(p, (a, i) => `Main.di("${p.id}", ${i}, () -> ${p.e.enPagina.java ?? funcion('java', p.e.enPagina.javascript.funcion)}(${a.join(', ')}));`)}\n}\n}`;
    escribe(d, { 'Main.java': `import java.util.concurrent.Callable;\n${junta(ps, /^import /)}\npublic class Main {
static void di(String id, int i, Callable<Object> f) { String r; try { r = j(f.call()); } catch (Throwable e) { r = "!" + e + " " + (e.getStackTrace().length > 0 ? e.getStackTrace()[0] : ""); } System.out.println(id + "\\t" + i + "\\t" + r); }
static String j(Object x) {
  if (x == null || x instanceof Number || x instanceof Boolean) return String.valueOf(x);
  if (x instanceof Iterable<?> t) { var s = new StringBuilder("["); for (Object y : t) s.append(s.length() > 1 ? "," : "").append(j(y)); return s + "]"; }
  if (x.getClass().isArray()) { var s = new StringBuilder("["); for (int i = 0; i < java.lang.reflect.Array.getLength(x); i++) s.append(i > 0 ? "," : "").append(j(java.lang.reflect.Array.get(x, i))); return s + "]"; }
  return "\\"" + x.toString().replace("\\\\", "\\\\\\\\").replace("\\"", "\\\\\\"") + "\\"";
}
public static void main(String[] a) { ${ps.map((_, k) => `P${k}.prueba();`).join(' ')} }
}\n${ps.map(una).join('\n')}\n` });
    return () => corre('java', ['-Dstdout.encoding=UTF-8', join(d, 'Main.java')]);
  },
  csharp(ps, d) {
    const una = (p, k) => `static class P${k} {\n${arriba(p.codigo, /^using [\w.= ]+;/)[1]}\npublic static void Prueba() {\n${llamadas(p, (a, i) => `Apoyo.Di("${p.id}", ${i}, () => ${funcion('csharp', p.e.enPagina.javascript.funcion)}(${a.join(', ')}));`)}\n}\n}`;
    escribe(d, { 'p.cs': `#:property PublishAot=false\n#:property Nullable=disable\n${junta(ps, /^using [\w.= ]+;/)}\nConsole.OutputEncoding = new System.Text.UTF8Encoding(false);\n${ps.map((_, k) => `P${k}.Prueba();`).join('\n')}
static class Apoyo {
  public static void Di(string id, int i, Func<object> f) { string r; try { r = J(f()); } catch (Exception e) { r = "!" + e.ToString().ReplaceLineEndings(" / "); } Console.WriteLine($"{id}\\t{i}\\t{r}"); }
  static string J(object x) => x switch { null => "null", bool b => b ? "true" : "false", string s => "\\"" + s.Replace("\\\\", "\\\\\\\\").Replace("\\"", "\\\\\\"") + "\\"", char c => "\\"" + c + "\\"", System.Collections.IEnumerable t => "[" + string.Join(",", t.Cast<object>().Select(J)) + "]", System.Runtime.CompilerServices.ITuple t => "[" + string.Join(",", Enumerable.Range(0, t.Length).Select(i => J(t[i]))) + "]", IFormattable n => n.ToString(null, System.Globalization.CultureInfo.InvariantCulture), _ => "!tipo" };
}\n${ps.map(una).join('\n')}\n` });
    return () => corre('dotnet', ['run', join(d, 'p.cs')], d);
  },
  go(ps, d) {
    const archivos = { 'go.mod': 'module banco\n\ngo 1.23\n', 'apoyo/apoyo.go': `package apoyo\n\nimport (\n\t"encoding/json"\n\t"fmt"\n)\n\nfunc E(n int) *int { return &n }\n\nfunc Di(id string, i int, f func() any) {\n\tdefer func() {\n\t\tif e := recover(); e != nil {\n\t\t\tfmt.Printf("%s\\t%d\\t!%v\\n", id, i, e)\n\t\t}\n\t}()\n\tr, e := json.Marshal(f())\n\tif e != nil {\n\t\tpanic(e)\n\t}\n\tfmt.Printf("%s\\t%d\\t%s\\n", id, i, r)\n}\n` };
    // Con varios resultados, la función de prueba los junta en una lista
    ps.forEach((p, k) => {
      const f = p.e.enPagina.javascript.funcion, varios = new RegExp(`func ${f}\\([^\\n]*\\) \\(([^()\\n]+)\\) \\{`).exec(p.codigo)?.[1].split(',').length ?? 1, rs = Array.from({ length: varios }, (_, i) => `r${i}`).join(', ');
      archivos[`p${k}/p.go`] = `package p${k}\n\n${p.codigo}\n`;
      archivos[`p${k}/prueba.go`] = `package p${k}\n\nimport "banco/apoyo"\n\nvar _ = apoyo.E\n\nfunc Prueba() {\n${llamadas(p, (a, i) => `apoyo.Di("${p.id}", ${i}, func() any { ${varios > 1 ? `${rs} := ${f}(${a.join(', ')}); return []any{${rs}}` : `return ${f}(${a.join(', ')})`} })`)}\n}\n`;
    });
    archivos['main.go'] = `package main\n\nimport (\n${ps.map((_, k) => `\t"banco/p${k}"`).join('\n')}\n)\n\nfunc main() {\n${ps.map((_, k) => `\tp${k}.Prueba()`).join('\n')}\n}\n`;
    escribe(d, archivos);
    return () => corre('go', ['run', '.'], d);
  },
  rust(ps, d) {
    const una = (p, k) => `mod p${k} {\n${p.codigo}\npub fn prueba() {\n${llamadas(p, (a, i) => `crate::di("${p.id}", ${i}, || crate::J::j(&${funcion('rust', p.e.enPagina.javascript.funcion)}(${a.map((x, j) => (Array.isArray(p.tipos[j]) ? `&${x}` : x)).join(', ')})));`)}\n}\n}`;
    escribe(d, { 'p.rs': `#![allow(warnings)]
pub fn di(id: &str, i: usize, f: impl FnOnce() -> String + std::panic::UnwindSafe) { let r = std::panic::catch_unwind(f).unwrap_or("!panic".into()); println!("{id}\\t{i}\\t{r}"); }
pub trait J { fn j(&self) -> String; }
macro_rules! num { ($($t:ty)*) => { $(impl J for $t { fn j(&self) -> String { self.to_string() } })* } }
num!(i32 i64 u32 u64 usize f64 bool);
impl J for str { fn j(&self) -> String { format!("\\"{}\\"", self.replace('\\\\', "\\\\\\\\").replace('"', "\\\\\\"")) } }
impl J for String { fn j(&self) -> String { self.as_str().j() } }
impl J for char { fn j(&self) -> String { self.to_string().j() } }
impl<T: J + ?Sized> J for &T { fn j(&self) -> String { (**self).j() } }
impl<T: J> J for [T] { fn j(&self) -> String { format!("[{}]", self.iter().map(|x| x.j()).collect::<Vec<_>>().join(",")) } }
impl<T: J> J for Vec<T> { fn j(&self) -> String { self.as_slice().j() } }
impl<T: J, const N: usize> J for [T; N] { fn j(&self) -> String { self.as_slice().j() } }
impl<T: J> J for Option<T> { fn j(&self) -> String { self.as_ref().map_or("null".into(), |x| x.j()) } }
impl<A: J, B: J> J for (A, B) { fn j(&self) -> String { format!("[{},{}]", self.0.j(), self.1.j()) } }
fn main() { ${ps.map((_, k) => `p${k}::prueba();`).join(' ')} }\n${ps.map(una).join('\n')}\n` });
    const exe = join(d, `p${process.platform === 'win32' ? '.exe' : ''}`);
    return async () => { const c = await corre('rustc', ['--edition=2024', '-o', exe, 'p.rs'], d); return c.error ? c : corre(exe, []); };
  },
  php(ps, d) {
    // Un proceso por problema: en PHP las funciones son globales. Van tres a la vez
    escribe(d, Object.fromEntries(ps.flatMap((p) => [[`${p.id}.php`, `<?php\n${p.codigo}\nforeach (json_decode(file_get_contents(__DIR__ . '/${p.id}.json'), true) as $__i => $__a) {\n    try { $__r = json_encode(${p.e.enPagina.javascript.funcion}(...$__a), JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE); } catch (Throwable $__e) { $__r = '!' . str_replace("\\n", ' / ', (string) $__e); }\n    echo "${p.id}\\t$__i\\t$__r\\n";\n}\n`], [`${p.id}.json`, JSON.stringify(p.e.pruebas.map((x) => x.argumentos))]])));
    return async () => { const cola = [...ps]; let stdout = '', error = ''; await Promise.all([1, 2, 3].map(async () => { for (let p = cola.shift(); p; p = cola.shift()) { const r = await corre('php', ['-d', 'display_errors=stderr', join(d, `${p.id}.php`)]); stdout += r.stdout; if (r.error) error += `${p.id}: ${r.error}\n`; } })); return { stdout, error }; };
  },
};

const fallos = [], cola = IDS.filter((l) => pendientes.some((p) => p.l === l)).sort((a, b) => ['csharp', 'rust', 'go', 'java'].includes(b) - ['csharp', 'rust', 'go', 'java'].includes(a));
await Promise.all([1, 2, 3].map(async () => {
  for (let l = cola.shift(); l; l = cola.shift()) {
    const inicio = Date.now(), ps = pendientes.filter((p) => p.l === l), { stdout, error } = await ARMA[l](ps, join(CACHE, l))();
    const sale = {}; for (const x of stdout.replace(/\r/g, '').split('\n')) { const [id, i, ...r] = x.split('\t'); if (r.length) (sale[id] ??= {})[i] = r.join('\t'); }
    let mal = 0;
    for (const p of ps) {
      const x = p.e.pruebas.map((t, i) => { const r = sale[p.id]?.[i]; if (r === undefined) return `«${t.nombre}»: no llegó a ejecutarse`; if (r.startsWith('!')) return `«${t.nombre}»: ${r.slice(1, 400)}`; const v = r === 'undefined' ? undefined : JSON.parse(r); return isDeepStrictEqual(v, t.espera) || (l === 'go' && v === null && Array.isArray(t.espera) && !t.espera.length) ? '' : `«${t.nombre}»: esperaba ${JSON.stringify(t.espera)} y dio ${r}`; }).filter(Boolean);
      if (x.length) { mal++; delete registro[`${p.id}/${l}`]; if (!error || Object.keys(sale).length) fallos.push(`${p.id}/${l}: ${x[0]}`); } else if (!error) registro[`${p.id}/${l}`] = p.huella;
    }
    if (error) fallos.push(`${l}:\n${error.split('\n').filter((e) => e.trim() && !/^warning/.test(e)).slice(0, 40).join('\n')}`);
    console.log(`${mal || error ? '✗' : '✓'} ${l}: ${ps.length - mal} de ${ps.length} (${((Date.now() - inicio) / 1000).toFixed(1)} s)`);
  }
}));
const existen = new Set(programas.map((p) => `${p.id}/${p.l}`));
writeFileSync(REGISTRO, `${JSON.stringify(Object.fromEntries(Object.entries(registro).filter(([k]) => existen.has(k)).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1)}\n`);
if (fallos.length) falla('No pasaron:', fallos);
console.log(`✓ ${pendientes.length} soluciones ejecutadas; ${programas.length} en total`);
