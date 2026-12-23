// @mostrar
int[] grados(int n, int[][] aristas) {
    var g = new int[n];
    for (int[] a : aristas) { // cada arista cuenta para sus dos extremos
        g[a[0]]++;
        g[a[1]]++;
    }
    return g;
}
// @fin

void main() {
    int[][] a = {{0, 1}, {0, 2}, {1, 2}, {1, 3}, {3, 4}};
    IO.println(Arrays.stream(grados(5, a)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
