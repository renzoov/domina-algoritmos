// @mostrar
int[] colorea(int[][] red, int[] orden) {
    var color = new int[red.length]; // 0: todavía sin color
    for (int x : orden) {
        var usados = new HashSet<Integer>(); // los de sus vecinos
        for (int v : red[x]) usados.add(color[v]);
        int k = 1;
        while (usados.contains(k)) k++;
        color[x] = k; // el primero que esté libre
    }
    return color;
}
// @fin

void main() {
    int[][] g = {{1, 3}, {0, 2, 3, 4}, {1, 4}, {0, 1, 4}, {1, 2, 3}};
    var p = new int[]{0, 2, 3, 1, 4};
    var q = new int[]{1, 3, 4, 0, 2};
    IO.println(Arrays.stream(colorea(g, p)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(Arrays.stream(colorea(g, q)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
