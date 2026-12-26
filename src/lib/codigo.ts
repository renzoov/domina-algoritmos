// Lee el código de un algoritmo en los 8 lenguajes, lo colorea y separa las marcas «@paso», que el alumno no ve.
// Falla la compilación si falta un lenguaje. Que esté verificado lo comprueba herramientas/ejemplos.mjs.
import { createHighlighter, type ThemeRegistrationAny } from 'shiki';
import { LENGUAJES, type Lenguaje } from '../data/lenguajes';
import registro from '../algoritmos/verificados.json';

const fuentes = import.meta.glob<string>('../algoritmos/*/{codigo,libreria}/*', { query: '?raw', import: 'default', eager: true });

const color = (scope: string[], foreground: string) => ({ scope, settings: { foreground } });
const tema: ThemeRegistrationAny = {
  name: 'puntos', type: 'dark',
  colors: { 'editor.background': '#0b090f', 'editor.foreground': '#ffffff' },
  tokenColors: [
    color(['comment', 'punctuation.definition.comment'], '#c9c2d6'),
    color(['keyword', 'storage', 'constant.language'], '#c58bff'),
    color(['keyword.operator', 'punctuation'], '#dcdcdc'),
    color(['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'storage.type.primitive', 'storage.type.built-in', 'keyword.type'], '#00d5ff'),
    color(['string', 'punctuation.definition.string'], '#ffd500'),
    color(['constant.numeric'], '#ff7cc4'),
    color(['entity.name.function', 'support.function'], '#b6ff00'),
  ],
};
let resaltador: ReturnType<typeof createHighlighter> | undefined;

export interface Linea { marca: string; trozos: { texto: string; color?: string }[] }
export interface Codigo { lenguaje: Lenguaje; nombre: string; archivo: string; version: string; texto: string; lineas: Linea[] }

/** Colorea un texto en un lenguaje de la web */
export async function colorea(id: Lenguaje, texto: string): Promise<Linea[]> {
  resaltador ??= createHighlighter({ themes: [tema], langs: LENGUAJES.map((l) => l.shiki) });
  // PHP solo se colorea después de «<?php»
  const prefijo = id === 'php' ? '<?php\n' : '';
  const { tokens } = (await resaltador).codeToTokens(prefijo + texto, { lang: LENGUAJES.find((l) => l.id === id)!.shiki, theme: 'puntos' });
  return tokens.slice(prefijo ? 1 : 0).map((ts) => ({ marca: '', trozos: ts.map((t) => ({ texto: t.content, color: t.color })) }));
}

const MARCA = /[ \t]*(?:#|\/\/) @paso (\w+)$/;

export async function leerCodigo(algoritmo: string, variante: 'codigo' | 'libreria' = 'codigo'): Promise<Codigo[]> {
  const salida: Codigo[] = [];
  for (const l of LENGUAJES) {
    const base = `../algoritmos/${algoritmo}/${variante}/`;
    const ruta = Object.keys(fuentes).find((f) => f.startsWith(base) && f.endsWith(l.ext));
    if (!ruta) {
      if (variante === 'codigo') throw new Error(`Falta ${algoritmo} en ${l.nombre}`);
      continue;
    }
    const cuerpo = fuentes[ruta].replace(/\r\n/g, '\n').match(/@mostrar\n([\s\S]+?)\n[ \t]*(?:#|\/\/) @fin/);
    if (!cuerpo) throw new Error(`${ruta}: faltan @mostrar y @fin`);
    const crudas = cuerpo[1].replace(/\t/g, '    ').split('\n');
    const sangria = Math.min(...crudas.filter((x) => x.trim()).map((x) => x.search(/\S/)));
    const marcas = crudas.map((x) => x.match(MARCA)?.[1] ?? '');
    const texto = crudas.map((x) => x.replace(MARCA, '').slice(sangria)).join('\n');
    salida.push({
      lenguaje: l.id, nombre: l.nombre, archivo: ruta.split('/').at(-1)!, texto,
      version: (registro.versiones as Record<string, string>)[l.id] ?? '',
      lineas: (await colorea(l.id, texto)).map((x, i) => ({ ...x, marca: marcas[i] ?? '' })),
    });
  }
  return salida;
}
