// @mostrar
int[] aplica(int n, int[][] cambios) {
    var d = new int[n + 1]; // un hueco más, para los que llegan al final
    for (var c : cambios) {
        d[c[0]] += c[2]; // aquí empieza
        d[c[1] + 1] -= c[2]; // aquí ya no
    }
    for (int i = 1; i < n; i++) d[i] += d[i - 1]; // sumas de prefijos: cada uno, con todo lo anterior
    return Arrays.copyOf(d, n);
}
// @fin

void main() {
    var r = aplica(6, new int[][]{{1, 3, 2}, {2, 5, 3}, {0, 1, -1}});
    IO.println(String.join(" ", Arrays.stream(r).mapToObj(String::valueOf).toList()));
}
