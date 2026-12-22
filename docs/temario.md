# domina-algoritmos: temario (aprobado el 2026-12-21)

Fuente de verdad del temario. Las decisiones de cómo se enseña están en [`decisiones.md`](decisiones.md); la idea original queda como historia en `ideas/domina-algoritmos.md`.

Las lecciones que implementan un algoritmo o una estructura llevan visualizador y código en los 9 lenguajes. Cada sección cierra con un Reto, que no se cuenta como lección.

| Ruta | Secciones | Lecciones |
|---|---|---|
| **Camino principal** | **74** | **500** |
| Ruta 1 · Empezar bien | 3 | 25 |
| Ruta 2 · Fundamentos y análisis | 8 | 51 |
| Ruta 3 · Estructuras lineales | 7 | 55 |
| Ruta 4 · Buscar y ordenar | 6 | 41 |
| Ruta 5 · Árboles | 9 | 70 |
| Ruta 6 · Grafos | 9 | 59 |
| Ruta 7 · Técnicas de diseño | 9 | 63 |
| Ruta 8 · Cadenas | 5 | 27 |
| Ruta 9 · Patrones de entrevista | 12 | 69 |
| Ruta 10 · Más allá | 6 | 40 |
| **Práctica final** | **15** | **92** |
| Ruta 11 · Proyectos | 10 | 67 |
| Ruta 12 · Entrevistas y siguiente paso | 5 | 25 |
| **Total** | **89** | **592** |

### Ruta 1 · Empezar bien

**0. Historia de los algoritmos** (10 lecciones y un reto)  
Gráfico principal: De Euclides a las entrevistas técnicas, en una línea de tiempo.

| # | Lección |
|---|---|
| 0.1 | Euclides y el máximo común divisor (300 a. C.) |
| 0.2 | Al-Juarismi: de su nombre viene "algoritmo" (siglo IX) |
| 0.3 | Ada Lovelace y el primer programa (1843) |
| 0.4 | Turing y qué se puede calcular (1936) |
| 0.5 | Von Neumann y el ordenamiento por mezcla (1945) |
| 0.6 | Dijkstra y el camino más corto (1956) |
| 0.7 | Knuth y El arte de programar (1968) |
| 0.8 | P contra NP (1971) |
| 0.9 | Algoritmos en todo: buscadores, mapas y redes |
| 0.10 | Las entrevistas técnicas |

**1. Qué es un algoritmo y qué es una estructura de datos** (7 lecciones y un reto)  
Gráfico principal: La misma búsqueda en una lista desordenada y en una ordenada.

| # | Lección |
|---|---|
| 1.1 | Qué es un algoritmo |
| 1.2 | Qué es una estructura de datos |
| 1.3 | Por qué van juntos |
| 1.4 | Dónde los usas sin saberlo |
| 1.5 | Por qué importan aunque uses librerías |
| 1.6 | Algoritmos en las entrevistas |
| 1.7 | Mitos frecuentes |

**2. Cómo usar esta web y cómo resolver problemas** (8 lecciones y un reto)  
Gráfico principal: Un problema resuelto en cinco pasos: entender, ejemplos, fuerza bruta, mejorar y probar.

| # | Lección |
|---|---|
| 2.1 | El visualizador: avanzar, retroceder y cambiar la velocidad |
| 2.2 | Elegir tu lenguaje |
| 2.3 | Ejecutar el código en la página |
| 2.4 | Leer pseudocódigo |
| 2.5 | Los cinco pasos para resolver un problema |
| 2.6 | Probar con casos borde |
| 2.7 | Cuando te atascas |
| 2.8 | Cómo practicar sin memorizar |

### Ruta 2 · Fundamentos y análisis

**3. Las matemáticas que necesitas** (7 lecciones y un reto)  
Gráfico principal: Una potencia y un logaritmo crecen uno frente al otro.

| # | Lección |
|---|---|
| 3.1 | Potencias y logaritmos |
| 3.2 | Sumatorias |
| 3.3 | Módulo y división entera |
| 3.4 | Contar: permutaciones y combinaciones |
| 3.5 | Probabilidad básica |
| 3.6 | Demostraciones sencillas |
| 3.7 | Lo que no necesitas |

**4. Notación O grande** (8 lecciones y un reto)  
Gráfico principal: Cinco curvas compiten cuando la entrada crece.

| # | Lección |
|---|---|
| 4.1 | Contar pasos, no segundos |
| 4.2 | O grande |
| 4.3 | Las complejidades comunes: 1, log n, n, n log n, n², 2ⁿ y n! |
| 4.4 | Reglas para calcularla |
| 4.5 | Peor, mejor y caso promedio |
| 4.6 | Omega y Theta |
| 4.7 | Calcularla en código real |
| 4.8 | Errores comunes al calcularla |

**5. Complejidad en memoria** (5 lecciones y un reto)  
Gráfico principal: La pila de llamadas crece y decrece con cada llamada.

| # | Lección |
|---|---|
| 5.1 | Memoria extra |
| 5.2 | Memoria de la entrada y de la salida |
| 5.3 | La pila de llamadas |
| 5.4 | Intercambiar tiempo por memoria |
| 5.5 | Algoritmos en el lugar |

**6. Análisis amortizado** (5 lecciones y un reto)  
Gráfico principal: Un arreglo que se duplica: casi siempre barato, a veces caro.

| # | Lección |
|---|---|
| 6.1 | Qué es el costo amortizado |
| 6.2 | El arreglo dinámico |
| 6.3 | El método del banquero |
| 6.4 | La pila con operación múltiple |
| 6.5 | Cuándo importa |

**7. Medir de verdad** (5 lecciones y un reto)  
Gráfico principal: La teoría dice O(n) igual para dos códigos; el cronómetro dice que uno es 10 veces más rápido.

| # | Lección |
|---|---|
| 7.1 | Medir tiempos en cada lenguaje |
| 7.2 | Constantes que la O esconde |
| 7.3 | La caché del procesador |
| 7.4 | Por qué un arreglo gana a una lista enlazada |
| 7.5 | Perfilar el código |

**8. Cómo se guardan los datos en memoria** (7 lecciones y un reto)  
Gráfico principal: Variables, punteros y referencias dibujados como cajas y flechas.

| # | Lección |
|---|---|
| 8.1 | Bits y bytes |
| 8.2 | Enteros, decimales y desbordamiento |
| 8.3 | Direcciones y punteros |
| 8.4 | Referencias en cada lenguaje |
| 8.5 | Pila y montón |
| 8.6 | Valor o referencia |
| 8.7 | El recolector de basura |

**9. Recursión** (8 lecciones y un reto)  
Gráfico principal: Cada llamada apila una caja y la respuesta vuelve hacia arriba.

| # | Lección |
|---|---|
| 9.1 | Qué es la recursión |
| 9.2 | Caso base y caso recursivo |
| 9.3 | La pila de llamadas paso a paso |
| 9.4 | El árbol de llamadas |
| 9.5 | Recursión de cola |
| 9.6 | De recursión a iteración |
| 9.7 | Cuándo usarla y cuándo no |
| 9.8 | Desbordamiento de pila |

**10. Demostrar que un algoritmo funciona** (6 lecciones y un reto)  
Gráfico principal: Un invariante se mantiene en cada vuelta del bucle.

| # | Lección |
|---|---|
| 10.1 | Por qué probar no basta |
| 10.2 | Invariantes de bucle |
| 10.3 | Inducción |
| 10.4 | Terminación |
| 10.5 | Casos borde |
| 10.6 | Pruebas basadas en propiedades |

### Ruta 3 · Estructuras lineales

**11. Arreglos** (8 lecciones y un reto)  
Gráfico principal: Insertar en medio mueve a todos los de la derecha.

| # | Lección |
|---|---|
| 11.1 | Qué es un arreglo |
| 11.2 | Acceso por índice en O(1) |
| 11.3 | Insertar y borrar |
| 11.4 | Arreglos dinámicos |
| 11.5 | Matrices y arreglos multidimensionales |
| 11.6 | Recorrer en orden y en espiral |
| 11.7 | Rotar e invertir |
| 11.8 | Los arreglos de cada lenguaje |

**12. Cadenas** (6 lecciones y un reto)  
Gráfico principal: Una cadena cambia y se crea una copia nueva.

| # | Lección |
|---|---|
| 12.1 | Cadenas como arreglos de caracteres |
| 12.2 | Inmutabilidad |
| 12.3 | Construir cadenas sin gastar de más |
| 12.4 | Unicode, bytes y emojis |
| 12.5 | Comparar y ordenar cadenas |
| 12.6 | Las cadenas de cada lenguaje |

**13. Listas enlazadas** (9 lecciones y un reto)  
Gráfico principal: Los nodos se conectan con flechas que cambian de lugar.

| # | Lección |
|---|---|
| 13.1 | Nodos y enlaces |
| 13.2 | Lista simple |
| 13.3 | Insertar y borrar |
| 13.4 | Lista doble |
| 13.5 | Lista circular |
| 13.6 | Nodo centinela |
| 13.7 | Invertir una lista |
| 13.8 | Puntero lento y rápido |
| 13.9 | Arreglo o lista enlazada |

**14. Pilas** (7 lecciones y un reto)  
Gráfico principal: Platos que se apilan y se sacan desde arriba.

| # | Lección |
|---|---|
| 14.1 | Qué es una pila |
| 14.2 | Con arreglo y con lista |
| 14.3 | Paréntesis balanceados |
| 14.4 | Evaluar expresiones |
| 14.5 | Deshacer y rehacer |
| 14.6 | La pila de llamadas |
| 14.7 | Pila de mínimos |

**15. Colas** (6 lecciones y un reto)  
Gráfico principal: Personas que entran por atrás y salen por adelante.

| # | Lección |
|---|---|
| 15.1 | Qué es una cola |
| 15.2 | Cola con arreglo circular |
| 15.3 | Cola con lista |
| 15.4 | Cola doble (deque) |
| 15.5 | Cola con dos pilas |
| 15.6 | Colas en la vida real: tareas e impresoras |

**16. Tablas hash** (10 lecciones y un reto)  
Gráfico principal: Una llave entra a la función hash y cae en su casilla.

| # | Lección |
|---|---|
| 16.1 | Qué es una tabla hash |
| 16.2 | Funciones hash |
| 16.3 | Colisiones |
| 16.4 | Encadenamiento |
| 16.5 | Direccionamiento abierto |
| 16.6 | Factor de carga y redimensionar |
| 16.7 | Conjuntos y mapas |
| 16.8 | Llaves propias: igualdad y hash |
| 16.9 | Ataques a tablas hash |
| 16.10 | Las tablas hash de cada lenguaje |

**17. Las estructuras de tu lenguaje** (9 lecciones y un reto)  
Gráfico principal: La misma tarea con las estructuras de nueve lenguajes.

| # | Lección |
|---|---|
| 17.1 | Python: list, dict, set, deque y heapq |
| 17.2 | JavaScript y TypeScript: Array, Map y Set |
| 17.3 | Java: el marco de colecciones |
| 17.4 | C#: System.Collections.Generic |
| 17.5 | Go: slices y maps |
| 17.6 | Rust: Vec, HashMap y BTreeMap |
| 17.7 | C++: la STL |
| 17.8 | PHP: arreglos y SPL |
| 17.9 | Tabla de costos de cada operación |

### Ruta 4 · Buscar y ordenar

**18. Búsqueda** (8 lecciones y un reto)  
Gráfico principal: La búsqueda binaria descarta la mitad en cada paso.

| # | Lección |
|---|---|
| 18.1 | Búsqueda lineal |
| 18.2 | Búsqueda binaria |
| 18.3 | Primera y última aparición |
| 18.4 | Insertar en orden |
| 18.5 | Búsqueda en arreglos rotados |
| 18.6 | Búsqueda por la respuesta |
| 18.7 | Búsqueda ternaria |
| 18.8 | Errores clásicos de la búsqueda binaria |

**19. Ordenamientos básicos** (6 lecciones y un reto)  
Gráfico principal: Barras que se intercambian hasta quedar en orden.

| # | Lección |
|---|---|
| 19.1 | Burbuja |
| 19.2 | Selección |
| 19.3 | Inserción |
| 19.4 | Shell |
| 19.5 | Comparar los cuatro |
| 19.6 | Cuándo la inserción es la mejor |

**20. Ordenamiento por mezcla** (6 lecciones y un reto)  
Gráfico principal: Un arreglo se divide hasta quedar en piezas y se vuelve a unir en orden.

| # | Lección |
|---|---|
| 20.1 | Dividir y mezclar |
| 20.2 | Mezclar dos listas ordenadas |
| 20.3 | Complejidad |
| 20.4 | Versión de abajo hacia arriba |
| 20.5 | Contar inversiones |
| 20.6 | Ordenar listas enlazadas |

**21. Quicksort** (8 lecciones y un reto)  
Gráfico principal: El pivote separa los menores a un lado y los mayores al otro.

| # | Lección |
|---|---|
| 21.1 | La idea |
| 21.2 | Partición de Lomuto |
| 21.3 | Partición de Hoare |
| 21.4 | Elegir el pivote |
| 21.5 | El peor caso |
| 21.6 | Partición en tres partes |
| 21.7 | Quickselect: el k-ésimo menor |
| 21.8 | Por qué es tan rápido en la práctica |

**22. Ordenar sin comparar** (5 lecciones y un reto)  
Gráfico principal: Los números caen en cubetas según sus dígitos.

| # | Lección |
|---|---|
| 22.1 | El límite de n log n |
| 22.2 | Ordenamiento por conteo |
| 22.3 | Radix |
| 22.4 | Por cubetas |
| 22.5 | Cuándo conviene cada uno |

**23. Ordenar en el mundo real** (8 lecciones y un reto)  
Gráfico principal: El sort de cada lenguaje, por dentro.

| # | Lección |
|---|---|
| 23.1 | Estabilidad |
| 23.2 | Timsort |
| 23.3 | Introsort |
| 23.4 | pdqsort |
| 23.5 | Ordenar con comparadores propios |
| 23.6 | Ordenar por varias llaves |
| 23.7 | El sort de cada lenguaje |
| 23.8 | Ordenamiento externo: más datos que memoria |

### Ruta 5 · Árboles

**24. Árboles** (9 lecciones y un reto)  
Gráfico principal: Un árbol se recorre de cuatro formas y cada una enciende los nodos en otro orden.

| # | Lección |
|---|---|
| 24.1 | Qué es un árbol |
| 24.2 | Raíz, hojas, altura y profundidad |
| 24.3 | Árboles binarios |
| 24.4 | Recorrido preorden |
| 24.5 | Inorden |
| 24.6 | Postorden |
| 24.7 | Por niveles |
| 24.8 | Representar un árbol en código |
| 24.9 | Árboles en la vida real |

**25. Árboles binarios de búsqueda** (7 lecciones y un reto)  
Gráfico principal: Insertar, buscar y borrar en un árbol que se mantiene ordenado.

| # | Lección |
|---|---|
| 25.1 | La propiedad del árbol de búsqueda |
| 25.2 | Buscar |
| 25.3 | Insertar |
| 25.4 | Borrar: los tres casos |
| 25.5 | Mínimo, máximo, sucesor y predecesor |
| 25.6 | Validar un árbol |
| 25.7 | El problema de los árboles desbalanceados |

**26. Árboles balanceados** (8 lecciones y un reto)  
Gráfico principal: Una rotación devuelve el equilibrio al árbol.

| # | Lección |
|---|---|
| 26.1 | Por qué balancear |
| 26.2 | Rotaciones |
| 26.3 | Árboles AVL |
| 26.4 | Árboles rojinegros |
| 26.5 | Árboles 2-3 |
| 26.6 | Treaps |
| 26.7 | Splay trees |
| 26.8 | Cuál usa cada lenguaje |

**27. Montículos y colas de prioridad** (11 lecciones y un reto)  
Gráfico principal: El elemento nuevo sube hasta su lugar en el montículo.

| # | Lección |
|---|---|
| 27.1 | Qué es un montículo |
| 27.2 | Guardarlo en un arreglo |
| 27.3 | Insertar y subir |
| 27.4 | Sacar y bajar |
| 27.5 | Construir en O(n) |
| 27.6 | Heapsort |
| 27.7 | Cola de prioridad |
| 27.8 | Cambiar la prioridad de un elemento |
| 27.9 | Los k mayores |
| 27.10 | La mediana de un flujo |
| 27.11 | Montículos de cada lenguaje |

**28. Tries** (7 lecciones y un reto)  
Gráfico principal: Las palabras comparten ramas por sus prefijos.

| # | Lección |
|---|---|
| 28.1 | Qué es un trie |
| 28.2 | Insertar y buscar |
| 28.3 | Buscar por prefijo |
| 28.4 | Autocompletado |
| 28.5 | Borrar |
| 28.6 | Tries comprimidos |
| 28.7 | Cuándo usar un trie |

**29. Árboles B y B+** (6 lecciones y un reto)  
Gráfico principal: Un nodo con muchas llaves, como las páginas de una base de datos.

| # | Lección |
|---|---|
| 29.1 | El problema del disco |
| 29.2 | Árboles B |
| 29.3 | Insertar y dividir nodos |
| 29.4 | Borrar y fusionar |
| 29.5 | Árboles B+ |
| 29.6 | Cómo los usan las bases de datos |

**30. Árboles para rangos** (8 lecciones y un reto)  
Gráfico principal: Una suma de un tramo que se calcula sin recorrerlo.

| # | Lección |
|---|---|
| 30.1 | Sumas de prefijos |
| 30.2 | Árbol de segmentos |
| 30.3 | Actualizaciones perezosas |
| 30.4 | Árbol de Fenwick |
| 30.5 | Tabla dispersa (sparse table) |
| 30.6 | Árboles de intervalos |
| 30.7 | Ancestro común con saltos binarios |
| 30.8 | Cuál elegir |

**31. Unión-búsqueda** (6 lecciones y un reto)  
Gráfico principal: Grupos que se unen y se consultan casi en tiempo constante.

| # | Lección |
|---|---|
| 31.1 | Conjuntos disjuntos |
| 31.2 | Unir y buscar |
| 31.3 | Unión por rango |
| 31.4 | Compresión de caminos |
| 31.5 | Complejidad casi constante |
| 31.6 | Aplicaciones |

**32. Más estructuras** (8 lecciones y un reto)  
Gráfico principal: Estructuras que usan bases de datos, cachés y buscadores.

| # | Lección |
|---|---|
| 32.1 | Skip list |
| 32.2 | Caché LRU |
| 32.3 | Caché LFU |
| 32.4 | Filtro de Bloom |
| 32.5 | Cola de prioridad indexada |
| 32.6 | Estructuras persistentes |
| 32.7 | Estructuras para varios hilos |
| 32.8 | Estructuras para cadenas: cuerdas (ropes) |

### Ruta 6 · Grafos

**33. Grafos** (8 lecciones y un reto)  
Gráfico principal: Una red de ciudades dibujada como nodos y aristas.

| # | Lección |
|---|---|
| 33.1 | Qué es un grafo |
| 33.2 | Dirigidos y no dirigidos |
| 33.3 | Con peso y sin peso |
| 33.4 | Matriz de adyacencia |
| 33.5 | Lista de adyacencia |
| 33.6 | Lista de aristas |
| 33.7 | Grafos implícitos: cuadrículas y estados |
| 33.8 | Grafos en la vida real |

**34. Búsqueda en anchura (BFS)** (7 lecciones y un reto)  
Gráfico principal: Una onda se expande nivel por nivel desde el inicio.

| # | Lección |
|---|---|
| 34.1 | La idea |
| 34.2 | La cola |
| 34.3 | Camino más corto sin pesos |
| 34.4 | BFS en cuadrículas |
| 34.5 | BFS desde varios orígenes |
| 34.6 | BFS en grafos de estados |
| 34.7 | BFS bidireccional |

**35. Búsqueda en profundidad (DFS)** (7 lecciones y un reto)  
Gráfico principal: Un explorador va hasta el fondo y regresa.

| # | Lección |
|---|---|
| 35.1 | La idea |
| 35.2 | Recursiva e iterativa |
| 35.3 | Componentes conexas |
| 35.4 | Detectar ciclos |
| 35.5 | Tiempos de entrada y salida |
| 35.6 | Inundar una región |
| 35.7 | BFS o DFS |

**36. Orden topológico** (6 lecciones y un reto)  
Gráfico principal: Tareas que se ordenan respetando sus dependencias.

| # | Lección |
|---|---|
| 36.1 | Grafos dirigidos sin ciclos |
| 36.2 | Algoritmo de Kahn |
| 36.3 | Con DFS |
| 36.4 | Detectar dependencias circulares |
| 36.5 | Caminos más largos en un DAG |
| 36.6 | Aplicaciones: compilar, instalar paquetes y planificar |

**37. Caminos más cortos** (8 lecciones y un reto)  
Gráfico principal: Dijkstra avanza como una mancha desde el origen.

| # | Lección |
|---|---|
| 37.1 | El problema |
| 37.2 | Dijkstra |
| 37.3 | Dijkstra con montículo |
| 37.4 | Bellman-Ford y ciclos negativos |
| 37.5 | Floyd-Warshall |
| 37.6 | A*: buscar con una pista |
| 37.7 | BFS 0-1 |
| 37.8 | Cuál usar en cada caso |

**38. Árboles de expansión mínima** (5 lecciones y un reto)  
Gráfico principal: Unir todas las ciudades con el menor cable posible.

| # | Lección |
|---|---|
| 38.1 | El problema |
| 38.2 | Kruskal |
| 38.3 | Prim |
| 38.4 | La propiedad del corte |
| 38.5 | Aplicaciones |

**39. Conectividad avanzada** (6 lecciones y un reto)  
Gráfico principal: Puentes que, si se cortan, separan la red.

| # | Lección |
|---|---|
| 39.1 | Componentes fuertemente conexas |
| 39.2 | Kosaraju |
| 39.3 | Tarjan |
| 39.4 | Puentes |
| 39.5 | Puntos de articulación |
| 39.6 | Grafo de componentes |

**40. Flujo en redes** (6 lecciones y un reto)  
Gráfico principal: Agua que pasa por tuberías con capacidad limitada.

| # | Lección |
|---|---|
| 40.1 | Flujo máximo |
| 40.2 | Ford-Fulkerson |
| 40.3 | Edmonds-Karp |
| 40.4 | Corte mínimo |
| 40.5 | Emparejamiento bipartito |
| 40.6 | Asignación de tareas |

**41. Problemas clásicos de grafos** (6 lecciones y un reto)  
Gráfico principal: Colorear un mapa sin que dos vecinos compartan color.

| # | Lección |
|---|---|
| 41.1 | Grafos bipartitos |
| 41.2 | Coloreo |
| 41.3 | Caminos de Euler |
| 41.4 | Caminos de Hamilton |
| 41.5 | El viajante |
| 41.6 | Centralidad y PageRank |

### Ruta 7 · Técnicas de diseño

**42. Fuerza bruta** (4 lecciones y un reto)  
Gráfico principal: Probar todas las opciones y ver cuánto tarda.

| # | Lección |
|---|---|
| 42.1 | Cuándo la fuerza bruta basta |
| 42.2 | Generar todas las opciones |
| 42.3 | Medir antes de optimizar |
| 42.4 | Fuerza bruta como prueba de otra solución |

**43. Divide y vencerás** (6 lecciones y un reto)  
Gráfico principal: Un problema se parte en dos, cada mitad en dos, y las respuestas se juntan.

| # | Lección |
|---|---|
| 43.1 | La idea |
| 43.2 | El teorema maestro |
| 43.3 | Potencia rápida |
| 43.4 | Multiplicar números grandes: Karatsuba |
| 43.5 | El par de puntos más cercano |
| 43.6 | Cuándo funciona |

**44. Algoritmos voraces** (7 lecciones y un reto)  
Gráfico principal: Elegir lo mejor de cada momento, y cuándo eso falla.

| # | Lección |
|---|---|
| 44.1 | La idea |
| 44.2 | Selección de actividades |
| 44.3 | Cambio de monedas: cuándo funciona y cuándo no |
| 44.4 | Mochila fraccionaria |
| 44.5 | Códigos de Huffman |
| 44.6 | Intervalos |
| 44.7 | Demostrar que lo voraz es correcto |

**45. Backtracking** (8 lecciones y un reto)  
Gráfico principal: Un árbol de decisiones que se poda cuando un camino no sirve.

| # | Lección |
|---|---|
| 45.1 | La plantilla |
| 45.2 | Subconjuntos |
| 45.3 | Permutaciones |
| 45.4 | Combinaciones |
| 45.5 | N reinas |
| 45.6 | Sudoku |
| 45.7 | Poda |
| 45.8 | Ramificación y acotación |

**46. Programación dinámica: la idea** (7 lecciones y un reto)  
Gráfico principal: Fibonacci recalcula lo mismo mil veces; con memoria, una sola.

| # | Lección |
|---|---|
| 46.1 | Subproblemas que se repiten |
| 46.2 | Memoización |
| 46.3 | Tabulación |
| 46.4 | Los pasos para diseñar una solución |
| 46.5 | Fibonacci y escaleras |
| 46.6 | Caminos en una cuadrícula |
| 46.7 | Reconstruir la solución |

**47. Programación dinámica clásica** (8 lecciones y un reto)  
Gráfico principal: Una tabla se llena casilla por casilla.

| # | Lección |
|---|---|
| 47.1 | Mochila 0-1 |
| 47.2 | Cambio de monedas |
| 47.3 | Subsecuencia común más larga |
| 47.4 | Distancia de edición |
| 47.5 | Subsecuencia creciente más larga |
| 47.6 | Partición de un conjunto |
| 47.7 | Multiplicar matrices en cadena |
| 47.8 | Cortar varillas |

**48. Programación dinámica avanzada** (6 lecciones y un reto)  
Gráfico principal: La misma idea aplicada a árboles, intervalos y máscaras.

| # | Lección |
|---|---|
| 48.1 | En intervalos |
| 48.2 | En árboles |
| 48.3 | Con máscaras de bits |
| 48.4 | Por dígitos |
| 48.5 | Ahorrar memoria |
| 48.6 | Optimizaciones conocidas |

**49. Manipulación de bits** (7 lecciones y un reto)  
Gráfico principal: Los bits de un número se encienden y se apagan.

| # | Lección |
|---|---|
| 49.1 | Operadores de bits |
| 49.2 | Encender, apagar y consultar un bit |
| 49.3 | Contar bits |
| 49.4 | Potencias de dos |
| 49.5 | XOR y sus trucos |
| 49.6 | Máscaras para conjuntos |
| 49.7 | Bits en cada lenguaje |

**50. Algoritmos con números** (10 lecciones y un reto)  
Gráfico principal: La criba tacha los múltiplos y deja los primos.

| # | Lección |
|---|---|
| 50.1 | Divisibilidad |
| 50.2 | Máximo común divisor: Euclides |
| 50.3 | Números primos |
| 50.4 | La criba de Eratóstenes |
| 50.5 | Factorizar |
| 50.6 | Potencia modular |
| 50.7 | Potencia de matrices |
| 50.8 | Aritmética modular |
| 50.9 | Combinatoria con módulo |
| 50.10 | Números aleatorios |

### Ruta 8 · Cadenas

**51. Problemas con cadenas** (5 lecciones y un reto)  
Gráfico principal: Dos punteros que se acercan para ver si es palíndromo.

| # | Lección |
|---|---|
| 51.1 | Palíndromos |
| 51.2 | Anagramas |
| 51.3 | Contar caracteres |
| 51.4 | Comparar y transformar |
| 51.5 | Subcadenas y subsecuencias |

**52. Buscar patrones** (6 lecciones y un reto)  
Gráfico principal: Un patrón se desliza sobre el texto y salta lo que ya sabe.

| # | Lección |
|---|---|
| 52.1 | Búsqueda ingenua |
| 52.2 | KMP |
| 52.3 | Rabin-Karp |
| 52.4 | Algoritmo Z |
| 52.5 | Boyer-Moore |
| 52.6 | Buscar muchos patrones: Aho-Corasick |

**53. Cadenas avanzadas** (5 lecciones y un reto)  
Gráfico principal: Todos los sufijos de una palabra, ordenados.

| # | Lección |
|---|---|
| 53.1 | Arreglo de sufijos |
| 53.2 | LCP |
| 53.3 | Árboles de sufijos |
| 53.4 | Manacher: el palíndromo más largo |
| 53.5 | Hashing de cadenas |

**54. Expresiones regulares por dentro** (5 lecciones y un reto)  
Gráfico principal: Una expresión regular se convierte en un autómata.

| # | Lección |
|---|---|
| 54.1 | Autómatas finitos |
| 54.2 | De la expresión al autómata |
| 54.3 | Autómatas deterministas y no deterministas |
| 54.4 | Retroceso catastrófico |
| 54.5 | Cómo lo hace cada lenguaje |

**55. Compresión** (6 lecciones y un reto)  
Gráfico principal: Un texto se encoge y vuelve a crecer sin perder nada.

| # | Lección |
|---|---|
| 55.1 | Codificación por longitud |
| 55.2 | Huffman |
| 55.3 | LZ77 |
| 55.4 | LZW |
| 55.5 | Compresión con y sin pérdida |
| 55.6 | Lo que usan zip y gzip |

### Ruta 9 · Patrones de entrevista

**56. Dos punteros** (6 lecciones y un reto)  
Gráfico principal: Dos flechas recorren el arreglo desde los extremos.

| # | Lección |
|---|---|
| 56.1 | La idea |
| 56.2 | Pares que suman un valor |
| 56.3 | Quitar duplicados |
| 56.4 | Mezclar en el lugar |
| 56.5 | Contenedor con más agua |
| 56.6 | Tres números que suman cero |

**57. Ventana deslizante** (6 lecciones y un reto)  
Gráfico principal: Una ventana se estira y se encoge sobre el arreglo.

| # | Lección |
|---|---|
| 57.1 | Ventana fija |
| 57.2 | Ventana variable |
| 57.3 | La subcadena más larga sin repetir |
| 57.4 | El subarreglo más corto |
| 57.5 | Ventana con un mapa de conteos |
| 57.6 | Errores comunes |

**58. Sumas de prefijos y diferencias** (5 lecciones y un reto)  
Gráfico principal: Sumas de tramos en un solo paso.

| # | Lección |
|---|---|
| 58.1 | Sumas de prefijos |
| 58.2 | Subarreglos que suman k |
| 58.3 | Prefijos en matrices |
| 58.4 | Arreglos de diferencias |
| 58.5 | Prefijos con mapas |

**59. Pila y cola monótonas** (5 lecciones y un reto)  
Gráfico principal: Una pila que solo guarda valores crecientes.

| # | Lección |
|---|---|
| 59.1 | Pila monótona |
| 59.2 | El siguiente mayor |
| 59.3 | Temperaturas diarias |
| 59.4 | El rectángulo más grande |
| 59.5 | Cola monótona: el máximo de una ventana |

**60. Intervalos** (5 lecciones y un reto)  
Gráfico principal: Reuniones que se superponen y se fusionan.

| # | Lección |
|---|---|
| 60.1 | Ordenar intervalos |
| 60.2 | Fusionar |
| 60.3 | Insertar |
| 60.4 | Salas de reunión |
| 60.5 | Líneas de barrido |

**61. Patrones con listas enlazadas** (6 lecciones y un reto)  
Gráfico principal: Un puntero va el doble de rápido y alcanza al otro en el ciclo.

| # | Lección |
|---|---|
| 61.1 | Detectar un ciclo |
| 61.2 | Encontrar el inicio del ciclo |
| 61.3 | El nodo del medio |
| 61.4 | Invertir por tramos |
| 61.5 | Mezclar listas ordenadas |
| 61.6 | Copiar una lista con punteros extra |

**62. Patrones con árboles** (6 lecciones y un reto)  
Gráfico principal: El mismo recorrido resuelve diez problemas distintos.

| # | Lección |
|---|---|
| 62.1 | Profundidad y diámetro |
| 62.2 | Caminos con una suma |
| 62.3 | El ancestro común más bajo |
| 62.4 | Serializar un árbol |
| 62.5 | Construir desde recorridos |
| 62.6 | Árboles por niveles |

**63. Patrones con grafos** (6 lecciones y un reto)  
Gráfico principal: Islas, rutas y dependencias con las mismas plantillas.

| # | Lección |
|---|---|
| 63.1 | Contar islas |
| 63.2 | Clonar un grafo |
| 63.3 | Cursos con requisitos |
| 63.4 | Escalera de palabras |
| 63.5 | Red de retrasos |
| 63.6 | Ciudades conectadas |

**64. Los k mejores con montículos** (5 lecciones y un reto)  
Gráfico principal: Un montículo pequeño guarda solo los k más grandes.

| # | Lección |
|---|---|
| 64.1 | Los k más frecuentes |
| 64.2 | Los k puntos más cercanos |
| 64.3 | Mezclar k listas |
| 64.4 | El k-ésimo en una matriz |
| 64.5 | Programar tareas |

**65. Patrones de programación dinámica** (6 lecciones y un reto)  
Gráfico principal: Diez problemas que parecen distintos y son la misma tabla.

| # | Lección |
|---|---|
| 65.1 | Reconocer un problema de programación dinámica |
| 65.2 | La mochila y sus variantes |
| 65.3 | Subsecuencias |
| 65.4 | Cuadrículas |
| 65.5 | Dos cadenas |
| 65.6 | Comprar y vender acciones |

**66. Diseñar estructuras de datos** (6 lecciones y un reto)  
Gráfico principal: Una caché LRU armada con una lista doble y una tabla hash.

| # | Lección |
|---|---|
| 66.1 | Cómo se pide en una entrevista |
| 66.2 | Caché LRU |
| 66.3 | Pila con mínimo |
| 66.4 | Iterador sobre estructuras anidadas |
| 66.5 | Limitador de peticiones |
| 66.6 | Línea de tiempo de una red social |

**67. Cómo enfrentar un problema de entrevista** (7 lecciones y un reto)  
Gráfico principal: Un problema nuevo resuelto en voz alta, paso a paso.

| # | Lección |
|---|---|
| 67.1 | Reconocer el patrón |
| 67.2 | Preguntar antes de programar |
| 67.3 | Empezar por fuerza bruta |
| 67.4 | Mejorar paso a paso |
| 67.5 | Probar a mano |
| 67.6 | Hablar mientras programas |
| 67.7 | Cuando no sale |

### Ruta 10 · Más allá

**68. Geometría computacional** (6 lecciones y un reto)  
Gráfico principal: La envolvente convexa abraza un conjunto de puntos.

| # | Lección |
|---|---|
| 68.1 | Puntos, vectores y orientación |
| 68.2 | Intersección de segmentos |
| 68.3 | Envolvente convexa |
| 68.4 | Punto dentro de un polígono |
| 68.5 | Área de un polígono |
| 68.6 | El par más cercano |

**69. Algoritmos aleatorios y probabilísticos** (7 lecciones y un reto)  
Gráfico principal: Un filtro de Bloom dice "quizás" o "seguro que no".

| # | Lección |
|---|---|
| 69.1 | Quicksort aleatorio |
| 69.2 | Barajar de forma justa |
| 69.3 | Muestreo de reservorio |
| 69.4 | Monte Carlo y Las Vegas |
| 69.5 | Filtros de Bloom |
| 69.6 | HyperLogLog: contar sin guardar |
| 69.7 | Count-Min Sketch |

**70. Problemas difíciles: P y NP** (7 lecciones y un reto)  
Gráfico principal: Un problema fácil de verificar pero difícil de resolver.

| # | Lección |
|---|---|
| 70.1 | Problemas tratables e intratables |
| 70.2 | P y NP |
| 70.3 | NP-completo |
| 70.4 | Reducciones |
| 70.5 | Algoritmos de aproximación |
| 70.6 | Heurísticas y búsqueda local |
| 70.7 | Qué hacer ante un problema difícil |

**71. Algoritmos en sistemas distribuidos** (5 lecciones y un reto)  
Gráfico principal: Servidores que se reparten las llaves con un anillo.

| # | Lección |
|---|---|
| 71.1 | Hashing consistente |
| 71.2 | Relojes lógicos |
| 71.3 | Consenso: la idea de Raft |
| 71.4 | Map-reduce |
| 71.5 | Árboles de Merkle |

**72. Algoritmos en el mundo real** (8 lecciones y un reto)  
Gráfico principal: Dónde vive cada algoritmo: tu base de datos, Git, tu GPS y tu buscador.

| # | Lección |
|---|---|
| 72.1 | Índices de bases de datos |
| 72.2 | El diff de Git |
| 72.3 | Rutas en mapas |
| 72.4 | Compresión de archivos |
| 72.5 | Hashes y criptografía |
| 72.6 | Buscadores y PageRank |
| 72.7 | Recomendaciones |
| 72.8 | Algoritmos de la IA: k vecinos, k-medias y descenso del gradiente |

**73. Programación competitiva** (7 lecciones y un reto)  
Gráfico principal: Un problema con límite de tiempo y su veredicto.

| # | Lección |
|---|---|
| 73.1 | Qué es |
| 73.2 | Plataformas |
| 73.3 | Leer los límites y elegir la complejidad |
| 73.4 | Entrada y salida rápidas |
| 73.5 | Plantillas |
| 73.6 | Por qué muchos usan C++ |
| 73.7 | Cómo entrenar |

### Ruta 11 · Proyectos

**74. Proyecto 1: tu propia librería de estructuras** (8 lecciones y un reto)  
Gráfico principal: Arreglo dinámico, lista, tabla hash y montículo hechos por ti.

| # | Lección |
|---|---|
| 74.1 | Elegir tu lenguaje |
| 74.2 | Arreglo dinámico |
| 74.3 | Lista doble |
| 74.4 | Tabla hash |
| 74.5 | Montículo |
| 74.6 | Árbol de búsqueda balanceado |
| 74.7 | Pruebas |
| 74.8 | Comparar con las del lenguaje |

**75. Proyecto 2: visualizador de ordenamientos** (6 lecciones y un reto)  
Gráfico principal: Tu propia página que anima siete ordenamientos.

| # | Lección |
|---|---|
| 75.1 | Dibujar el arreglo |
| 75.2 | Registrar cada paso |
| 75.3 | Siete algoritmos |
| 75.4 | Contar comparaciones e intercambios |
| 75.5 | Comparar con datos casi ordenados |
| 75.6 | Publicarlo |

**76. Proyecto 3: buscador con autocompletado y corrector** (6 lecciones y un reto)  
Gráfico principal: Escribes "algoritmso" y te sugiere "algoritmos".

| # | Lección |
|---|---|
| 76.1 | Índice invertido |
| 76.2 | Trie para autocompletar |
| 76.3 | Distancia de edición |
| 76.4 | Ordenar resultados |
| 76.5 | Filtro de Bloom para palabras |
| 76.6 | Pruebas y tiempos |

**77. Proyecto 4: rutas en el mapa de tu ciudad** (7 lecciones y un reto)  
Gráfico principal: Calles reales y el camino más corto entre dos puntos.

| # | Lección |
|---|---|
| 77.1 | Cargar calles de OpenStreetMap |
| 77.2 | Construir el grafo |
| 77.3 | Dijkstra |
| 77.4 | A* |
| 77.5 | Comparar tiempos |
| 77.6 | Dibujar la ruta en el mapa |
| 77.7 | Pruebas |

**78. Proyecto 5: compresor de archivos** (7 lecciones y un reto)  
Gráfico principal: Un programa que comprime y descomprime sin perder un bit.

| # | Lección |
|---|---|
| 78.1 | Leer bytes |
| 78.2 | Huffman |
| 78.3 | LZ77 |
| 78.4 | Combinar ambos |
| 78.5 | Medir la compresión |
| 78.6 | Comparar con gzip |
| 78.7 | Pruebas |

**79. Proyecto 6: comparador de textos como el de Git** (6 lecciones y un reto)  
Gráfico principal: Dos versiones de un archivo y sus diferencias en colores.

| # | Lección |
|---|---|
| 79.1 | Subsecuencia común más larga |
| 79.2 | El algoritmo de Myers |
| 79.3 | Mostrar diferencias por líneas |
| 79.4 | Por palabras |
| 79.5 | Aplicar un parche |
| 79.6 | Pruebas |

**80. Proyecto 7: laberintos y sudokus** (6 lecciones y un reto)  
Gráfico principal: Generar laberintos, resolverlos y resolver cualquier sudoku.

| # | Lección |
|---|---|
| 80.1 | Generar laberintos con DFS |
| 80.2 | Con Kruskal aleatorio |
| 80.3 | Resolver con BFS y A* |
| 80.4 | Sudoku con backtracking |
| 80.5 | Poda para ir más rápido |
| 80.6 | Animarlo |

**81. Proyecto 8: tu propia base de datos de llaves y valores** (7 lecciones y un reto)  
Gráfico principal: Guardar, buscar y recorrer por rangos, con datos en disco.

| # | Lección |
|---|---|
| 81.1 | Tabla hash en memoria |
| 81.2 | Skip list ordenada |
| 81.3 | Árbol B en disco |
| 81.4 | Consultas por rango |
| 81.5 | Caché LRU |
| 81.6 | Comparar estructuras |
| 81.7 | Pruebas |

**82. Proyecto 9: red social y sus grafos** (7 lecciones y un reto)  
Gráfico principal: Amigos en común, sugerencias, grados de separación y comunidades.

| # | Lección |
|---|---|
| 82.1 | Modelar la red |
| 82.2 | Amigos en común |
| 82.3 | Grados de separación con BFS |
| 82.4 | Sugerencias de amistad |
| 82.5 | Comunidades con unión-búsqueda |
| 82.6 | Los más influyentes con PageRank |
| 82.7 | Pruebas |

**83. Proyecto 10: planificador de proyectos** (7 lecciones y un reto)  
Gráfico principal: Tareas con dependencias, la ruta crítica y la agenda del equipo.

| # | Lección |
|---|---|
| 83.1 | Tareas y dependencias |
| 83.2 | Orden topológico |
| 83.3 | Detectar ciclos |
| 83.4 | Ruta crítica |
| 83.5 | Repartir tareas con montículos |
| 83.6 | Intervalos en el calendario |
| 83.7 | Pruebas |

### Ruta 12 · Entrevistas y siguiente paso

**84. Preguntas de entrevista** (5 lecciones y un reto)  
Gráfico principal: Tarjetas que se voltean.

| # | Lección |
|---|---|
| 84.1 | Complejidad y análisis: 15 preguntas |
| 84.2 | Estructuras de datos: 25 |
| 84.3 | Ordenar y buscar: 10 |
| 84.4 | Grafos: 15 |
| 84.5 | Programación dinámica y técnicas: 15 |

**85. Banco de problemas** (5 lecciones y un reto)  
Gráfico principal: 150 problemas ordenados por patrón y dificultad, con solución en cada lenguaje.

| # | Lección |
|---|---|
| 85.1 | Cómo usar el banco |
| 85.2 | Fáciles: 50 |
| 85.3 | Medios: 70 |
| 85.4 | Difíciles: 30 |
| 85.5 | Repaso espaciado |

**86. Entrevistas simuladas** (6 lecciones y un reto)  
Gráfico principal: Un problema con tiempo, tu solución y la comparación.

| # | Lección |
|---|---|
| 86.1 | Un problema de arreglos |
| 86.2 | Uno de árboles |
| 86.3 | Uno de grafos |
| 86.4 | Uno de programación dinámica |
| 86.5 | Diseñar una estructura: caché LRU |
| 86.6 | Explicar la complejidad |

**87. Plan de estudio** (4 lecciones y un reto)  
Gráfico principal: Un calendario de 12 semanas que marca tu avance.

| # | Lección |
|---|---|
| 87.1 | Plan de 12 semanas |
| 87.2 | Plan corto de 4 semanas |
| 87.3 | Repasar sin olvidar |
| 87.4 | Medir tu avance |

**88. Siguiente paso** (5 lecciones y un reto)  
Gráfico principal: Un mapa de lo que sigue.

| # | Lección |
|---|---|
| 88.1 | Libros clásicos para seguir |
| 88.2 | Cursos universitarios gratuitos |
| 88.3 | Programación competitiva en serio |
| 88.4 | Comunidad en español |
| 88.5 | Mantenerte en forma |

## Proyectos (aprobados: 10)
**En los diez:** el alumno elige su lenguaje entre los nueve, y cada proyecto trae pruebas y medición de tiempos.

| # | Proyecto | Qué practica |
|---|---|---|
| 1 | **Tu propia librería de estructuras** | Arreglo dinámico, lista doble, tabla hash, montículo y árbol balanceado, comparados con los del lenguaje |
| 2 | Visualizador de ordenamientos | Siete ordenamientos animados, con comparaciones, intercambios y tiempos |
| 3 | **Buscador con autocompletado y corrector** | Índice invertido, trie, distancia de edición y filtro de Bloom |
| 4 | **Rutas en el mapa de tu ciudad** | Calles reales de OpenStreetMap, Dijkstra y A* |
| 5 | Compresor de archivos | Huffman y LZ77, comparado con gzip |
| 6 | **Comparador de textos como el de Git** | Subsecuencia común más larga y el algoritmo de Myers |
| 7 | Laberintos y sudokus | Generar con DFS y Kruskal, resolver con BFS, A* y backtracking |
| 8 | **Tu propia base de datos de llaves y valores** | Tabla hash, skip list, árbol B en disco y caché LRU |
| 9 | Red social y sus grafos | BFS, unión-búsqueda y PageRank |
| 10 | Planificador de proyectos | Orden topológico, ruta crítica, montículos e intervalos |

### Cobertura
| Secciones | Proyecto |
|---|---|
| 0 a 2. Empezar | No aplica: es teoría y práctica en el Reto |
| 3 a 10. Fundamentos y análisis | 1, 2 y 7 |
| 11 a 17. Estructuras lineales | 1 y 3 |
| 18. Búsqueda | 3 y 8 |
| 19 a 23. Ordenar | 2 |
| 24 a 26. Árboles y árboles balanceados | 1 |
| 27. Montículos | 1 y 10 |
| 28. Tries | 3 |
| 29. Árboles B | 8 |
| 30. Árboles para rangos | Excepción: se practica en su Reto |
| 31. Unión-búsqueda | 9 |
| 32. Más estructuras | 3 y 8 |
| 33 a 35. Grafos, BFS y DFS | 4, 7 y 9 |
| 36. Orden topológico | 10 |
| 37. Caminos más cortos | 4 |
| 38. Árboles de expansión | 7 |
| 39 y 40. Conectividad y flujo | Excepción: se practican en su Reto |
| 41. Problemas clásicos | 9 |
| 42. Fuerza bruta | Excepción: se practica en su Reto |
| 43. Divide y vencerás | 2 |
| 44. Voraces | 5 |
| 45. Backtracking | 7 |
| 46 y 47. Programación dinámica | 3 y 6 |
| 48. Programación dinámica avanzada | Excepción: se practica en su Reto |
| 49. Bits | 5 |
| 50. Números | Excepción: se practica en su Reto |
| 51 y 52. Cadenas y patrones | 3 |
| 53 y 54. Cadenas avanzadas y expresiones regulares | Excepción: se practican en su Reto |
| 55. Compresión | 5 |
| 56 a 67. Patrones de entrevista | Excepción: se practican en el banco de problemas |
| 68. Geometría | Excepción: se practica en su Reto |
| 69. Aleatorios y probabilísticos | 3 (filtro de Bloom) |
| 70. P y NP | Excepción: se practica en su Reto |
| 71. Sistemas distribuidos | Excepción: se practica en su Reto |
| 72. Algoritmos en el mundo real | No aplica: es un recorrido |
| 73. Programación competitiva | Excepción: se practica en su Reto |

## Libros revisados (solo como mapa de temas)
La carpeta `Otros/Algoritmos` tiene 34 libros y `Otros/Computer Science` 7. Se revisaron los índices de:
- *Algorithms, 4th Edition* (Sedgewick y Wayne) → secciones 11 a 16, 18 a 23, 25, 26, 33 a 38, 52, 54 y 55.
- *Essential Algorithms* (Wiley) → secciones 50, 29, 40, 70 y 71.
- *Grokking Algorithms* (Manning) → la forma de explicar con dibujos, secciones 18, 9, 34, 37, 44 y 46.
- *Algorithms in a Nutshell* (O'Reilly) → secciones 37, 40 y 68.
- *Data Structures and Algorithms in Python* (Wiley) → secciones 4, 6, 9 y 13 a 15.
- *Python Algorithms* (Apress) → secciones 10, 43, 44 y 70.
- *Classic Computer Science Problems in Python* (Manning) → secciones 45 y 72 y el proyecto 7.

**Solo se leyeron los índices**, no los libros completos.

