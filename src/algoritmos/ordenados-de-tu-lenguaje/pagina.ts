// Lección 26.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Guardar 8, 3, 10, 1 y 6; verlos en orden, el menor y el siguiente del 6",
  salida: "1 3 6 8 10, después 1 y después 8",
  enPagina: {
    python: { llamada: "print(*en_orden([8, 3, 10, 1, 6]))\nfor x in menor_y_siguiente([8, 3, 10, 1, 6], 6):\n    print(x)", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(enOrden([8, 3, 10, 1, 6]).join(' '));\nfor (const x of menorYSiguiente([8, 3, 10, 1, 6], 6)) console.log(x);", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(enOrden([8, 3, 10, 1, 6]).join(' '));\nfor (const x of menorYSiguiente([8, 3, 10, 1, 6], 6)) console.log(x);", funcion: '', plantilla: '' },
  },
  pruebas: [],
  libreria: {
    python: "No trae ninguno. `bisect` sobre una lista busca en `O(log n)`, pero insertar mueve los demás: `O(n)`. Va muy bien hasta decenas de miles. Para más, la biblioteca **sortedcontainers**.",
    javascript: "No trae ninguno. `Map` y `Set` recuerdan el orden **de llegada**, no el de los valores. Lo normal es un arreglo ordenado con búsqueda binaria.",
    typescript: "Igual que en JavaScript: `Map` y `Set` guardan el orden de llegada, no el de los valores.",
    java: "`TreeSet` y `TreeMap` son **rojinegros**. `ceiling`, `higher`, `floor`, `lower`, `subSet`… todas en `O(log n)`. Además, `HashMap` convierte en rojinegra una casilla con demasiadas llaves.",
    csharp: "`SortedSet` es un **rojinegro**, y `SortedDictionary` lo usa por dentro. `GetViewBetween` da una parte sin copiarla. Ojo: `SortedList` es otra cosa, dos arreglos ordenados, y su inserción es `O(n)`.",
    go: "No trae ninguno: en `container` solo hay `heap`, `list` y `ring`. Lo normal es una lista con `slices.BinarySearch` y `slices.Insert`. Para más, paquetes como `google/btree`.",
    rust: "`BTreeSet` y `BTreeMap` son **árboles B**: hasta 11 llaves por nodo, para aprovechar la caché. `range` da los que están entre dos límites.",
    php: "No trae ninguno. Se usa un arreglo y `sort`, o búsqueda binaria para insertar. `SplMinHeap` da el menor, pero es un montículo: no sirve para buscar.",
  },
} satisfies Pagina;
