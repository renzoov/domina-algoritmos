// Lección 16.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al guardar un cofre en (2, 3), buscarlo con otro punto igual y contar llaves",
  salida: "cofre y 2",
  enPagina: {
    python: { llamada: "tesoros = {Punto(2, 3): \"vacio\", Punto(5, 1): \"mapa\"}\ntesoros[Punto(2, 3)] = \"cofre\"\nprint(tesoros[Punto(2, 3)])\nprint(len(tesoros))", funcion: '', plantilla: '' },
    javascript: { llamada: "const tesoros = new Map([[clave({ x: 2, y: 3 }), 'vacio'], [clave({ x: 5, y: 1 }), 'mapa']]);\ntesoros.set(clave({ x: 2, y: 3 }), 'cofre');\nconsole.log(tesoros.get(clave({ x: 2, y: 3 })));\nconsole.log(tesoros.size);", funcion: '', plantilla: '' },
    typescript: { llamada: "const tesoros = new Map([[clave({ x: 2, y: 3 }), 'vacio'], [clave({ x: 5, y: 1 }), 'mapa']]);\ntesoros.set(clave({ x: 2, y: 3 }), 'cofre');\nconsole.log(tesoros.get(clave({ x: 2, y: 3 })));\nconsole.log(tesoros.size);", funcion: '', plantilla: '' },
  },
  pruebas: [],
  libreria: {
    python: "Con `frozen=True`, `dataclass` escribe la igualdad y el hash, y además impide cambiar el punto. Una tupla `(2, 3)` también sirve de llave; una lista, no: puede cambiar.",
    javascript: "`Map` compara los objetos por referencia y no se puede cambiar. La salida habitual es convertir la llave en un texto. No olvides el separador.",
    typescript: "Igual que en JavaScript: los tipos no cambian cómo compara `Map`. Convierte la llave en un texto con separador.",
    java: "Un `record` ya trae `equals` y `hashCode` a partir de sus campos. En una clase normal tienes que escribir los dos: si falta uno, la búsqueda falla.",
    csharp: "Un `record struct` compara y calcula el hash con sus campos. En una clase normal, escribe `Equals` y `GetHashCode`; si no, compara referencias.",
    go: "Una estructura sirve de llave directamente si todos sus campos se pueden comparar con `==`. Con un *slice* dentro, no compila.",
    rust: "`derive` escribe las reglas a partir de los campos. Hacen falta las tres: `PartialEq`, `Eq` y `Hash`. Sin ellas, el programa no compila.",
    php: "Las llaves de un arreglo solo pueden ser enteros o textos. Se construye un texto con separador. `SplObjectStorage` acepta objetos, pero los compara por identidad.",
  },
} satisfies Pagina;
