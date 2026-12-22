/// <reference lib="webworker" />
// Corre dentro del worker: JavaScript directamente, TypeScript sin sus tipos y Python con Pyodide.
import type { Pruebas, Resultado } from './ejecutor';

const TOPE = 20_000;
interface Pyodide {
  runPython(codigo: string, opciones?: { globals?: unknown }): unknown;
  globals: { get(n: string): () => { set(k: string, v: unknown): void; destroy(): void } };
  setStdout(o: { batched: (t: string) => void }): void;
  setStderr(o: { batched: (t: string) => void }): void;
}
let python: Promise<Pyodide> | undefined;

const anotador = () => {
  let t = '';
  return { pon: (s: string) => { if (t.length < TOPE) t += `${s}\n`; else if (!t.endsWith('…')) t += '…'; }, lee: () => t };
};
const ver = (v: unknown): string => {
  if (typeof v === 'string') return v;
  if (typeof v === 'object' && v !== null) { try { return JSON.stringify(v); } catch { return String(v); } }
  return String(v);
};

async function javascript(codigo: string, esTs: boolean, pruebas?: Pruebas): Promise<Resultado> {
  let fuente = codigo;
  if (esTs) {
    const { transform } = await import('sucrase');
    try { fuente = transform(codigo, { transforms: ['typescript'], disableESTransforms: true }).code; } catch (e) { return { salida: '', error: `Error de sintaxis: ${(e as Error).message}` }; }
  }
  postMessage({ tipo: 'empieza' });
  const salida = anotador();
  const log = (...a: unknown[]) => salida.pon(a.map(ver).join(' '));
  try {
    const f = new Function('console', '__casos', `"use strict";\n${fuente}\n;${pruebas ? `return __casos.map((c) => ${pruebas.funcion}(...c));` : ''}`);
    const valores = f({ log, info: log, warn: log, error: log }, pruebas?.casos);
    return { salida: salida.lee(), ...(pruebas ? { valores: JSON.parse(JSON.stringify(valores, (_, v) => (v === undefined ? null : v))) } : {}) };
  } catch (e) { return { salida: salida.lee(), error: e instanceof Error ? `${e.name}: ${e.message}` : String(e) }; }
}

async function correPython(codigo: string, pruebas?: Pruebas): Promise<Resultado> {
  if (!python) {
    postMessage({ tipo: 'cargando' });
    const base = '/pyodide/';
    python = import(/* @vite-ignore */ `${self.location.origin}${base}pyodide.mjs`).then((m) => m.loadPyodide({ indexURL: base }));
    python.catch(() => { python = undefined; });
  }
  const py = await python;
  postMessage({ tipo: 'empieza' });
  const salida = anotador();
  py.setStdout({ batched: salida.pon });
  py.setStderr({ batched: salida.pon });
  const globals = py.globals.get('dict')();
  try {
    py.runPython(codigo, { globals });
    if (!pruebas) return { salida: salida.lee() };
    globals.set('__casos', JSON.stringify(pruebas.casos));
    const json = py.runPython(`import json as __json\n__json.dumps([${pruebas.funcion}(*c) for c in __json.loads(__casos)])`, { globals });
    return { salida: salida.lee(), valores: JSON.parse(json as string) };
  } catch (e) {
    // Solo lo que se refiere al código del alumno, sin las líneas internas de Pyodide
    const lineas = String((e as Error).message).trimEnd().split('\n');
    const desde = lineas.findIndex((l) => l.includes('File "<exec>"'));
    return { salida: salida.lee(), error: (desde < 0 ? lineas.slice(-1) : lineas.slice(desde)).join('\n').replaceAll('File "<exec>", line', 'Línea') };
  } finally { globals.destroy(); }
}

self.onmessage = async ({ data }: MessageEvent<{ lenguaje: string; codigo: string; pruebas?: Pruebas }>) => {
  try {
    const resultado = data.lenguaje === 'python' ? await correPython(data.codigo, data.pruebas) : await javascript(data.codigo, data.lenguaje === 'typescript', data.pruebas);
    postMessage({ tipo: 'listo', resultado });
  } catch (e) { postMessage({ tipo: 'fallo', error: String(e) }); }
};
