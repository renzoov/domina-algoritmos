// @mostrar
double producto(int[] a, int[] b) { return IntStream.range(0, a.length).map(i -> a[i] * b[i]).sum(); }

double parecido(int[] a, int[] b) { // 1: mismos gustos; 0: nada en común
    return producto(a, b) / Math.sqrt(producto(a, a) * producto(b, b));
}

int[] recomienda(int[][] notas, int yo) {
    int otro = IntStream.range(0, notas.length).filter(u -> u != yo).boxed()
        .max(Comparator.comparingDouble(u -> parecido(notas[yo], notas[u]))).get();
    int pelicula = IntStream.range(0, notas[yo].length).filter(p -> notas[yo][p] == 0).boxed() // las que no he visto
        .max(Comparator.comparingInt(p -> notas[otro][p])).get();
    return new int[]{otro, pelicula};
}
// @fin

void main() {
    int[][] notas = {{5, 4, 1, 0, 0}, {1, 0, 5, 0, 4}, {5, 5, 0, 3, 1}, {0, 1, 4, 2, 5}};
    var r = recomienda(notas, 0);
    IO.println(r[0] + " " + (int) (parecido(notas[0], notas[r[0]]) * 100) + " " + r[1]);
}
