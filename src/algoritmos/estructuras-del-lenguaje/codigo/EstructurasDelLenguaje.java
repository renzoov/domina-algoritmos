void main() {
    // @mostrar
    // Lista: arreglo dinámico
    List<Integer> lista = new ArrayList<>(List.of(5, 2, 9));
    lista.add(4);
    Collections.sort(lista);              // 2 4 5 9

    // Pila: ArrayDeque, por un extremo
    Deque<Integer> pila = new ArrayDeque<>();
    pila.push(1);
    pila.push(2);
    int cima = pila.pop();                // 2

    // Cola: ArrayDeque, por los dos extremos
    Queue<Integer> cola = new ArrayDeque<>(List.of(1, 2));
    int primero = cola.poll();            // 1

    // Conjunto: sin repetidos
    Set<Integer> conjunto = new HashSet<>(List.of(1, 2, 2, 3));
    int distintos = conjunto.size();      // 3

    // Mapa: de llave a valor
    Map<String, Integer> mapa = new HashMap<>();
    for (String palabra : List.of("sol", "mar", "sol")) {
        mapa.merge(palabra, 1, Integer::sum);
    }
    int veces = mapa.get("sol");          // 2
    // @fin
    IO.println(String.join(" ", lista.stream().map(String::valueOf).toList()));
    IO.println(cima);
    IO.println(primero);
    IO.println(distintos);
    IO.println(veces);
}
