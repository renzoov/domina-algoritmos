// Genera src/data/temario.json a partir de docs/temario.md, que es la fuente de verdad del temario.
//
//   node herramientas/temario.mjs              escribe el JSON
//   node herramientas/temario.mjs --comprobar  falla si el JSON no está al día (lo usa la compilación)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const FUENTE = 'docs/temario.md';
const DESTINO = 'src/data/temario.json';

const aSlug = (t) => t.replace(/[*`]/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SUELTAS = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'y', 'o', 'que', 'en', 'a', 'al', 'con', 'por', 'para', 'su', 'sus', 'se', 'lo', 'no', 'es', 'como']);

/** Dirección corta: lo que va antes de «:» o «(», con seis palabras como mucho y sin palabras sueltas al final */
function slugCorto(titulo) {
  const antes = titulo.split(/[:(]/)[0];
  const p = aSlug(aSlug(antes) ? antes : titulo).split('-').slice(0, 6);
  while (p.length > 1 && SUELTAS.has(p.at(-1))) p.pop();
  return p.join('-');
}
const unico = (usados, slug, n) => { const s = usados.has(slug) ? `${slug}-${n}` : slug; usados.add(s); return s; };

const texto = readFileSync(FUENTE, 'utf8');
const rutas = [];
/** Los proyectos no son una ruta, pero se guardan con la misma forma: una sección por proyecto y una lección por paso */
const proyectos = { n: 0, slug: 'proyectos', titulo: 'Proyectos', secciones: [] };
let ruta = null;
let seccion = null;

for (const linea of texto.split(/\r?\n/)) {
  const r = linea.match(/^### Ruta (\d+) · (.+)$/);
  if (r) {
    ruta = { n: Number(r[1]), slug: aSlug(r[2]), titulo: r[2].trim(), secciones: [] };
    rutas.push(ruta);
    seccion = null;
    continue;
  }
  if (linea === '### Proyectos') { ruta = proyectos; seccion = null; continue; }
  if (/^#{2,3} /.test(linea)) { ruta = seccion = null; continue; }
  if (!ruta) continue;
  const p = ruta === proyectos && linea.match(/^\*\*(Proyecto (\d+): .+?)\*\* \((\d+) pasos/);
  const s = p ? [p[0], p[2], p[1], p[3]] : linea.match(/^\*\*(\d+)\. (.+?)\*\* \((\d+) lecciones/);
  if (s) {
    seccion = { n: Number(s[1]), slug: slugCorto(s[2]), titulo: s[2].trim(), grafico: '', declaradas: Number(s[3]), lecciones: [] };
    ruta.secciones.push(seccion);
    continue;
  }
  if (!seccion) continue;
  const g = linea.match(/^Gráfico principal: (.+)$/);
  if (g) { seccion.grafico = g[1].trim(); continue; }
  const l = linea.match(/^\| (\d+)\.(\d+) \| (.+?) \|$/);
  if (l) {
    if (Number(l[1]) !== seccion.n || Number(l[2]) !== seccion.lecciones.length + 1) throw new Error(`Numeración rota en ${l[1]}.${l[2]}`);
    seccion.lecciones.push({ slug: slugCorto(l[3]), titulo: l[3].trim() });
  }
}

const secciones = rutas.flatMap((r) => r.secciones);
for (const s of [...secciones, ...proyectos.secciones]) {
  if (s.lecciones.length !== s.declaradas) throw new Error(`La sección ${s.n} dice ${s.declaradas} lecciones y tiene ${s.lecciones.length}`);
  delete s.declaradas;
  const usados = new Set();
  s.lecciones.forEach((l, i) => { l.slug = unico(usados, l.slug, i + 1); });
}
for (const r of [...rutas, proyectos]) { const usados = new Set(); for (const s of r.secciones) s.slug = unico(usados, s.slug, s.n); }

// Los totales de la tabla del comienzo tienen que cuadrar con lo que hay debajo
const total = texto.match(/\*\*Total\*\* \| \*\*(\d+)\*\* \| \*\*(\d+)\*\*/);
const nLecciones = secciones.reduce((a, s) => a + s.lecciones.length, 0);
if (!total || Number(total[1]) !== secciones.length || Number(total[2]) !== nLecciones) throw new Error(`Los totales no cuadran: hay ${secciones.length} secciones y ${nLecciones} lecciones`);

const json = `${JSON.stringify({ secciones: secciones.length, lecciones: nLecciones, rutas, proyectos }, null, 1)}\n`;
const resumen = `${rutas.length} rutas, ${secciones.length} secciones y ${nLecciones} lecciones, más ${proyectos.secciones.length} proyectos`;
if (process.argv.includes('--comprobar')) {
  if (!existsSync(DESTINO) || readFileSync(DESTINO, 'utf8').replace(/\r\n/g, '\n') !== json) {
    console.error(`✗ ${DESTINO} no está al día con ${FUENTE}: ejecuta «npm run temario»`);
    process.exit(1);
  }
  console.log(`✓ Temario al día: ${resumen}`);
} else {
  writeFileSync(DESTINO, json);
  console.log(`✓ ${DESTINO}: ${resumen}`);
}
