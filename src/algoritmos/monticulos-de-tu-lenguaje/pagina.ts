// Lección 27.11: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Meter 5, 2, 8 y 1; sacar los dos menores y después el mayor de los mismos números",
  salida: "1, 2 y 8",
  enPagina: {
    python: { llamada: "probar([5, 2, 8, 1])", funcion: '', plantilla: '' },
    javascript: { llamada: "const menores = new Monticulo((a, b) => a < b), mayores = new Monticulo((a, b) => a > b);\nfor (const x of [5, 2, 8, 1]) {\n  menores.meter(x);\n  mayores.meter(x);\n}\nconsole.log(menores.sacar());\nconsole.log(menores.sacar());\nconsole.log(mayores.sacar());", funcion: '', plantilla: '' },
    typescript: { llamada: "const menores = new Monticulo((a, b) => a < b), mayores = new Monticulo((a, b) => a > b);\nfor (const x of [5, 2, 8, 1]) {\n  menores.meter(x);\n  mayores.meter(x);\n}\nconsole.log(menores.sacar());\nconsole.log(menores.sacar());\nconsole.log(mayores.sacar());", funcion: '', plantilla: '' },
  },
  pruebas: [],
  libreria: {
    python: "`heapq` trabaja sobre **una lista normal** y da el menor. Desde la 3.14 hay también `heapq.heappush_max` y compañía. Antes se cambiaba el signo. `heapq.nlargest(k, xs)` da los k mayores.",
    javascript: "**No trae ninguno.** Se escribe uno corto o se usa un paquete de npm, como `heap-js`. Para pocos datos, un arreglo ordenado sirve.",
    typescript: "**No trae ninguno**, igual que JavaScript. Escribe uno genérico, con la función que compara.",
    java: "`PriorityQueue` da el **menor**. Para el mayor, pásale `Comparator.reverseOrder()`. Ojo: al recorrerla con `for`, **no sale en orden**.",
    csharp: "`PriorityQueue<Dato, Prioridad>` separa el dato y su prioridad, y da el **menor**. Es un montículo de **cuatro** hijos por nodo, y no respeta el orden de llegada en los empates.",
    go: "`container/heap` pide que escribas cinco métodos: `Len`, `Less`, `Swap`, `Push` y `Pop`. Ojo: se llama a `heap.Push(&h, x)`, no a `h.Push(x)`.",
    rust: "`BinaryHeap` da el **mayor**. Para el menor, envuelve cada dato en `Reverse`. `into_sorted_vec` lo devuelve ordenado.",
    php: "`SplMinHeap` da el menor y `SplMaxHeap`, el mayor. `SplPriorityQueue` da el de **mayor** prioridad. Recorrer un montículo con `foreach` **lo vacía**.",
  },
} satisfies Pagina;
