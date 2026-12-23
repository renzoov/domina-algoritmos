// Lección 23.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Por ciudad y, dentro, de mayor a menor edad",
  salida: "Sol Leo Ana Eva",
  enPagina: {
    python: { llamada: "gente = [(\"Eva\", \"Lima\", 30), (\"Leo\", \"Cusco\", 25), (\"Ana\", \"Lima\", 41), (\"Sol\", \"Cusco\", 38)]\nprint(*[p[0] for p in ordenar(gente)])", funcion: '', plantilla: '' },
    javascript: { llamada: "const gente = [\n  { nombre: 'Eva', ciudad: 'Lima', edad: 30 },\n  { nombre: 'Leo', ciudad: 'Cusco', edad: 25 },\n  { nombre: 'Ana', ciudad: 'Lima', edad: 41 },\n  { nombre: 'Sol', ciudad: 'Cusco', edad: 38 },\n];\nconsole.log(ordenar(gente).map((p) => p.nombre).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const gente = [\n  { nombre: 'Eva', ciudad: 'Lima', edad: 30 },\n  { nombre: 'Leo', ciudad: 'Cusco', edad: 25 },\n  { nombre: 'Ana', ciudad: 'Lima', edad: 41 },\n  { nombre: 'Sol', ciudad: 'Cusco', edad: 38 },\n];\nconsole.log(ordenar(gente).map((p) => p.nombre).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
