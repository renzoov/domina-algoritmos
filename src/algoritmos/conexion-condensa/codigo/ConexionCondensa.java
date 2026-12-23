// @mostrar
Set<String> condensa(int[][] red, int[] grupo) {
    var flechas = new LinkedHashSet<String>(); // no repite, y recuerda el orden
    for (int a = 0; a < red.length; a++) {
        for (int b : red[a]) {
            if (grupo[a] != grupo[b]) flechas.add(grupo[a] + "-" + grupo[b]); // las de dentro sobran
        }
    }
    return flechas;
}
// @fin

void main() {
    int[][] g = {{1}, {2, 4}, {0, 3}, {4}, {5}, {3, 6}, {7}, {6}};
    var c = new int[]{0, 0, 0, 1, 1, 1, 2, 2};
    IO.println(String.join(" ", condensa(g, c)));
}
