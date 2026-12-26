// Lección 71.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "1000 claves en 4 servidores. Llega el quinto: ¿cuántas cambian de sitio con el resto y con el anillo?",
  salida: "796 175",
  enPagina: {
    python: { llamada: "claves = [f\"clave{i}\" for i in range(1000)]\nanillo = Anillo()\nfor s in \"ABCD\":\n    anillo.llega(s)\nantes = [anillo.de_quien(c) for c in claves]\nanillo.llega(\"E\")\ncon_resto = sum(mezcla(c) % 4 != mezcla(c) % 5 for c in claves)\ncon_anillo = sum(anillo.de_quien(c) != a for c, a in zip(claves, antes))\nprint(con_resto, con_anillo)", funcion: '', plantilla: '' },
    javascript: { llamada: "const claves = Array.from({ length: 1000 }, (_, i) => `clave${i}`);\nconst anillo = new Anillo();\nfor (const s of 'ABCD') anillo.llega(s);\nconst antes = claves.map((c) => anillo.deQuien(c));\nanillo.llega('E');\nconst conResto = claves.filter((c) => mezcla(c) % 4 !== mezcla(c) % 5).length;\nconst conAnillo = claves.filter((c, i) => anillo.deQuien(c) !== antes[i]).length;\nconsole.log(conResto, conAnillo);", funcion: '', plantilla: '' },
    typescript: { llamada: "const claves = Array.from({ length: 1000 }, (_, i) => `clave${i}`);\nconst anillo = new Anillo();\nfor (const s of 'ABCD') anillo.llega(s);\nconst antes = claves.map((c) => anillo.deQuien(c));\nanillo.llega('E');\nconst conResto = claves.filter((c) => mezcla(c) % 4 !== mezcla(c) % 5).length;\nconst conAnillo = claves.filter((c, i) => anillo.deQuien(c) !== antes[i]).length;\nconsole.log(conResto, conAnillo);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
