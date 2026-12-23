// Lección 16.10: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con Ana de 31 años, Beto de 25 y Caro de 40, y quitando a Beto",
  salida: "31, 0, 2 y 71",
  enPagina: {
    python: { llamada: "print(ana)\nprint(falta)\nprint(cuantos)\nprint(suma)", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(ana);\nconsole.log(falta);\nconsole.log(cuantos);\nconsole.log(suma);", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(ana);\nconsole.log(falta);\nconsole.log(cuantos);\nconsole.log(suma);", funcion: '', plantilla: '' },
  },
  pruebas: [],
  libreria: {
    python: "`dict` y `set`. `edades[\"zoe\"]` da un error si no está; `get`, no. Desde Python 3.7, `dict` conserva el orden de llegada; `set`, no. No cambies el tamaño mientras lo recorres.",
    javascript: "Usa `Map` y `Set`: aceptan cualquier llave y conservan el orden de llegada. En un objeto normal, las llaves son textos (o símbolos) y las que parecen números enteros van primero.",
    typescript: "`Map<string, number>` dice los tipos de llave y valor. `get` puede devolver `undefined`, y el compilador te obliga a pensarlo.",
    java: "`HashMap` y `HashSet`, sin orden. `LinkedHashMap` conserva el de llegada y `TreeMap` ordena por llave. `get` devuelve `null` si no está.",
    csharp: "`Dictionary` y `HashSet`. `edades[\"zoe\"]` lanza una excepción si no está: usa `TryGetValue`. No cuentes con ningún orden al recorrer.",
    go: "Si la llave no está, `edades[\"zoe\"]` da el valor cero del tipo. Para saber si estaba: `v, ok := edades[\"zoe\"]`. Go cambia el orden de recorrido a propósito.",
    rust: "`HashMap` y `HashSet`, sin orden y protegidos contra ataques. `get` devuelve un `Option`. `BTreeMap` mantiene las llaves ordenadas.",
    php: "El arreglo de PHP es una tabla hash con orden de llegada. Las llaves son enteros o textos, y `\"5\"` se convierte en el entero 5. `isset` da falso si el valor es `null`.",
  },
} satisfies Pagina;
