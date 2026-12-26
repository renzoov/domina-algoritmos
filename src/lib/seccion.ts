// El .zip de una sección: el código de sus algoritmos en los 8 lenguajes, con sus datos y la salida que tiene que dar.
import type { Escrita } from '../data/temario';
import { LENGUAJES } from '../data/lenguajes';

const archivos = import.meta.glob<string>('../algoritmos/*/{entrada.txt,salida.txt,codigo/*,libreria/*}', { query: '?raw', import: 'default', eager: true });

/** Los algoritmos que usa una sección, en el orden de sus lecciones */
export const algoritmos = (escritas: Escrita[], n: number) => [...new Set(escritas.filter((e) => e.ruta.slug !== 'proyectos' && e.seccion.n === n).flatMap((e) => [...(e.entrada.body?.matchAll(/algoritmo="([\w-]+)"/g) ?? [])].map((m) => m[1])))];

/** Quita las marcas que usa la web: @mostrar, @fin y @paso */
export const limpia = (t: string) => t.replace(/\r\n/g, '\n').replace(/^[ \t]*(?:#|\/\/) @(?:mostrar|fin)[ \t]*\n/gm, '').replace(/[ \t]*(?:#|\/\/) @paso \w+$/gm, '');

const COMO = `| Lenguaje | Cómo se ejecuta, dentro de la carpeta del algoritmo |
|---|---|
| Python | \`python programa.py < entrada.txt\` |
| JavaScript | \`node programa.js < entrada.txt\` |
| TypeScript | \`node programa.ts < entrada.txt\` (Node 22.18 o superior) |
| Java | \`java Programa.java < entrada.txt\` |
| C# | \`dotnet run Programa.cs < entrada.txt\` (.NET 10 o superior) |
| Go | \`go run programa.go < entrada.txt\` |
| Rust | \`rustc --edition=2024 programa.rs\` y después \`./programa < entrada.txt\` |
| PHP | \`php programa.php < entrada.txt\` |`;

export function paraZip(escritas: Escrita[], n: number): [string, string][] {
  const seccion = escritas.find((e) => e.seccion.n === n)!.seccion, ids = algoritmos(escritas, n), sale: [string, string][] = [];
  for (const id of ids) for (const [ruta, texto] of Object.entries(archivos)) {
    const base = `../algoritmos/${id}/`;
    if (ruta.startsWith(base)) sale.push([`${id}/${ruta.slice(base.length).replace('codigo/', '')}`, limpia(texto)]);
  }
  return [['LEEME.md', `# ${n}. ${seccion.titulo}\n\nEl código de la sección en ${LENGUAJES.length} lenguajes. Hay una carpeta por algoritmo. \`entrada.txt\` son los datos y \`salida.txt\`, lo que tiene que salir. Si está vacío, el programa no lee nada. En \`libreria\` está la versión que usa lo que ya trae el lenguaje, cuando la hay.\n\n${COMO}\n\nEn PowerShell no existe \`<\`: usa \`Get-Content entrada.txt | python programa.py\`.\n`], ...sale];
}
