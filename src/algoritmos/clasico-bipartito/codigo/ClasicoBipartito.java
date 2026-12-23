// @mostrar
List<Integer> equipos(int[][] red) {
    var lado = new int[red.length];
    Arrays.fill(lado, -1);
    for (int inicio = 0; inicio < red.length; inicio++) { // por si hay varios trozos
        if (lado[inicio] != -1) continue;
        lado[inicio] = 0;
        var cola = new ArrayDeque<Integer>(List.of(inicio));
        while (!cola.isEmpty()) {
            int x = cola.poll();
            for (int v : red[x]) {
                if (lado[v] == -1) {
                    lado[v] = 1 - lado[x]; // el equipo contrario
                    cola.add(v);
                } else if (lado[v] == lado[x]) {
                    return List.of(); // dos vecinos en el mismo equipo
                }
            }
        }
    }
    return Arrays.stream(lado).boxed().toList();
}
// @fin

void main() {
    int[][] g = {{1, 3}, {0, 2, 4}, {1, 5}, {0, 4}, {1, 3, 5}, {2, 4}};
    IO.println(equipos(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
