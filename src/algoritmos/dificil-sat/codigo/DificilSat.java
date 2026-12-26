// @mostrar
boolean cumple(int[][] formula, int m) { // cada grupo necesita al menos un acierto
    return Arrays.stream(formula).allMatch(grupo ->
        Arrays.stream(grupo).anyMatch(x -> (m >> Math.abs(x) - 1 & 1) == (x > 0 ? 1 : 0)));
}

int resuelve(int n, int[][] formula) {
    for (int m = 0; m < 1 << n; m++) // cada bit de m es el valor de una variable
        if (cumple(formula, m)) return m;
    return -1;
}
// @fin

void main() {
    int m = resuelve(4, new int[][]{{1, 2}, {-1, 3}, {-3, 4}, {-2, 4}, {-1, -4}});
    IO.println(String.join(" ", IntStream.range(0, 4).mapToObj(i -> "" + (m >> i & 1)).toList()));
    IO.println(resuelve(3, new int[][]{{1, 2}, {-1, 3}, {-2, 3}, {-3}}) >= 0 ? "si" : "no");
}
