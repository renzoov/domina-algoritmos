// Lección 23.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Una copia en orden y la lista original",
  salida: "«1 5 9 10» y «5 10 1 9»",
  enPagina: {
    python: { llamada: "lista = [5, 10, 1, 9]\nprint(*en_orden(lista))\nprint(*lista)", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [5, 10, 1, 9];\nconsole.log(enOrden(lista).join(' '));\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [5, 10, 1, 9];\nconsole.log(enOrden(lista).join(' '));\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
  libreria: {
    python: "`sorted` devuelve una lista nueva; `lista.sort()` ordena la tuya y devuelve `None`. Los dos son estables: Timsort, que desde la 3.11 decide las mezclas con *powersort*.",
    javascript: "`toSorted` devuelve otra; `sort` cambia la tuya. Sin comparador, **los números se ordenan como textos**: 1, 10, 5, 9. Es estable desde 2019, y en Chrome y Node es Timsort.",
    typescript: "Igual que en JavaScript. El compilador **no te avisa** si olvidas el comparador con números.",
    java: "`Arrays.sort` cambia el arreglo. Con números sueltos usa quicksort de dos pivotes; con objetos, Timsort, que es estable. `list.sort(null)` usa el orden natural.",
    csharp: "`Array.Sort` y `List.Sort` cambian la tuya y **no son estables** (introsort). `Order` y `OrderBy` devuelven otra secuencia y sí lo son.",
    go: "`slices.Sort` cambia la tuya y **no es estable** (pdqsort). Si te importan los empates, `slices.SortStableFunc`. `slices.Sorted` recoge un iterador en una lista nueva.",
    rust: "`sort` es estable y pide algo de memoria; `sort_unstable` no la pide y suele ser más rápido. Los `f64` no tienen orden total: usa `sort_by(f64::total_cmp)`.",
    php: "`sort` cambia la tuya y **renumera las llaves**. `asort` ordena por valor conservándolas y `ksort` ordena por llave. Todas son estables desde la 8.0.",
  },
} satisfies Pagina;
