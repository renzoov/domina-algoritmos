// Lección 66.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Ana sigue a Luis y a Eva; los 3 mensajes más nuevos que ve",
  salida: "m5 m4 m2",
  enPagina: {
    python: { llamada: "r = Red()\nr.sigue[\"ana\"] |= {\"luis\", \"eva\"}\nfor quien, texto in [(\"luis\", \"m1\"), (\"eva\", \"m2\"), (\"sara\", \"m3\"), (\"luis\", \"m4\"), (\"ana\", \"m5\")]:\n    r.publica(quien, texto)\nprint(*r.linea(\"ana\", 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "const r = new Red();\nr.sigue('ana', 'luis');\nr.sigue('ana', 'eva');\nfor (const [q, t] of [['luis', 'm1'], ['eva', 'm2'], ['sara', 'm3'], ['luis', 'm4'], ['ana', 'm5']]) r.publica(q, t);\nconsole.log(r.linea('ana', 3).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const r = new Red();\nr.sigue('ana', 'luis');\nr.sigue('ana', 'eva');\nfor (const [q, t] of [['luis', 'm1'], ['eva', 'm2'], ['sara', 'm3'], ['luis', 'm4'], ['ana', 'm5']]) r.publica(q, t);\nconsole.log(r.linea('ana', 3).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
