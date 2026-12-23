// @mostrar
int[] importancia(int[][] enlaces) {
    int n = enlaces.length;
    int[] todas = IntStream.range(0, n).toArray();
    var peso = new double[n];
    Arrays.fill(peso, 1.0 / n); // al empezar, todas igual
    for (int vuelta = 0; vuelta < 50; vuelta++) {
        var nuevo = new double[n];
        Arrays.fill(nuevo, 0.15 / n); // quien se cansa salta a cualquiera
        for (int pagina = 0; pagina < n; pagina++) {
            int[] destinos = enlaces[pagina].length > 0 ? enlaces[pagina] : todas; // sin enlaces: a cualquiera
            for (int v : destinos) nuevo[v] += 0.85 * peso[pagina] / destinos.length;
        }
        peso = nuevo;
    }
    return Arrays.stream(peso).mapToInt(p -> (int) Math.round(100 * p)).toArray();
}
// @fin

void main() {
    int[][] g = {{1, 2}, {2}, {0}, {2}};
    IO.println(Arrays.stream(importancia(g)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
