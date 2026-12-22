// Contenido común de los bocetos: rutas, lecciones y búsqueda binaria en los 9 lenguajes.
// Las marcas «@paso x» dicen qué línea corresponde a cada paso; no se muestran al alumno.
window.DATOS = {
  rutas: [
    ['Empezar bien', 3], ['Fundamentos y análisis', 8, 'La O grande'], ['Estructuras lineales', 7], ['Buscar y ordenar', 6, 'Búsqueda'],
    ['Árboles', 9, 'Árboles de búsqueda'], ['Grafos', 9, 'BFS'], ['Técnicas de diseño', 9], ['Cadenas', 5],
    ['Patrones de entrevista', 12], ['Más allá', 6], ['Proyectos', 10], ['Entrevistas', 5],
  ],
  secciones: [[18, 'Búsqueda'], [19, 'Ordenamientos básicos'], [20, 'Ordenamiento por mezcla'], [21, 'Quicksort'], [22, 'Ordenar sin comparar'], [23, 'Ordenar en el mundo real']],
  lecciones: ['Búsqueda lineal', 'Búsqueda binaria', 'Primera y última aparición', 'Insertar en orden', 'Arreglos rotados', 'Búsqueda por la respuesta', 'Búsqueda ternaria', 'Errores clásicos'],
  codigo: {
    Python: `def busqueda_binaria(lista, objetivo):
    izquierda, derecha = 0, len(lista) - 1  # @paso inicio
    while izquierda <= derecha:
        medio = (izquierda + derecha) // 2  # @paso medio
        if lista[medio] == objetivo:  # @paso comparar
            return medio  # @paso encontrado
        if lista[medio] < objetivo:
            izquierda = medio + 1  # @paso subir
        else:
            derecha = medio - 1  # @paso bajar
    return -1  # @paso noesta`,
    JavaScript: `function busquedaBinaria(lista, objetivo) {
  let izquierda = 0, derecha = lista.length - 1; // @paso inicio
  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2); // @paso medio
    if (lista[medio] === objetivo) { // @paso comparar
      return medio; // @paso encontrado
    }
    if (lista[medio] < objetivo) {
      izquierda = medio + 1; // @paso subir
    } else {
      derecha = medio - 1; // @paso bajar
    }
  }
  return -1; // @paso noesta
}`,
    TypeScript: `function busquedaBinaria(lista: number[], objetivo: number): number {
  let izquierda = 0, derecha = lista.length - 1; // @paso inicio
  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2); // @paso medio
    if (lista[medio] === objetivo) { // @paso comparar
      return medio; // @paso encontrado
    }
    if (lista[medio] < objetivo) {
      izquierda = medio + 1; // @paso subir
    } else {
      derecha = medio - 1; // @paso bajar
    }
  }
  return -1; // @paso noesta
}`,
    Java: `static int busquedaBinaria(int[] lista, int objetivo) {
    int izquierda = 0, derecha = lista.length - 1; // @paso inicio
    while (izquierda <= derecha) {
        int medio = izquierda + (derecha - izquierda) / 2; // @paso medio
        if (lista[medio] == objetivo) { // @paso comparar
            return medio; // @paso encontrado
        }
        if (lista[medio] < objetivo) {
            izquierda = medio + 1; // @paso subir
        } else {
            derecha = medio - 1; // @paso bajar
        }
    }
    return -1; // @paso noesta
}`,
    'C#': `static int BusquedaBinaria(int[] lista, int objetivo)
{
    int izquierda = 0, derecha = lista.Length - 1; // @paso inicio
    while (izquierda <= derecha)
    {
        int medio = izquierda + (derecha - izquierda) / 2; // @paso medio
        if (lista[medio] == objetivo) // @paso comparar
            return medio; // @paso encontrado
        if (lista[medio] < objetivo)
            izquierda = medio + 1; // @paso subir
        else
            derecha = medio - 1; // @paso bajar
    }
    return -1; // @paso noesta
}`,
    Go: `func busquedaBinaria(lista []int, objetivo int) int {
    izquierda, derecha := 0, len(lista)-1 // @paso inicio
    for izquierda <= derecha {
        medio := izquierda + (derecha-izquierda)/2 // @paso medio
        if lista[medio] == objetivo { // @paso comparar
            return medio // @paso encontrado
        }
        if lista[medio] < objetivo {
            izquierda = medio + 1 // @paso subir
        } else {
            derecha = medio - 1 // @paso bajar
        }
    }
    return -1 // @paso noesta
}`,
    Rust: `fn busqueda_binaria(lista: &[i32], objetivo: i32) -> i32 {
    let (mut izquierda, mut derecha) = (0, lista.len() as i32 - 1); // @paso inicio
    while izquierda <= derecha {
        let medio = izquierda + (derecha - izquierda) / 2; // @paso medio
        if lista[medio as usize] == objetivo { // @paso comparar
            return medio; // @paso encontrado
        }
        if lista[medio as usize] < objetivo {
            izquierda = medio + 1; // @paso subir
        } else {
            derecha = medio - 1; // @paso bajar
        }
    }
    -1 // @paso noesta
}`,
    'C++': `int busqueda_binaria(const std::vector<int>& lista, int objetivo) {
    int izquierda = 0, derecha = (int)lista.size() - 1; // @paso inicio
    while (izquierda <= derecha) {
        int medio = izquierda + (derecha - izquierda) / 2; // @paso medio
        if (lista[medio] == objetivo) { // @paso comparar
            return medio; // @paso encontrado
        }
        if (lista[medio] < objetivo) {
            izquierda = medio + 1; // @paso subir
        } else {
            derecha = medio - 1; // @paso bajar
        }
    }
    return -1; // @paso noesta
}`,
    PHP: `function busquedaBinaria(array $lista, int $objetivo): int {
    [$izquierda, $derecha] = [0, count($lista) - 1]; // @paso inicio
    while ($izquierda <= $derecha) {
        $medio = intdiv($izquierda + $derecha, 2); // @paso medio
        if ($lista[$medio] === $objetivo) { // @paso comparar
            return $medio; // @paso encontrado
        }
        if ($lista[$medio] < $objetivo) {
            $izquierda = $medio + 1; // @paso subir
        } else {
            $derecha = $medio - 1; // @paso bajar
        }
    }
    return -1; // @paso noesta
}`,
  },
};
