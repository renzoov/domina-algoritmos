// @mostrar
List<String> une(int[][] ratos) {
    var orden = ratos.clone();
    Arrays.sort(orden, Comparator.comparingInt(r -> r[0])); // por su inicio
    var unidos = new ArrayList<int[]>();
    for (int[] r : orden) {
        if (!unidos.isEmpty() && r[0] <= unidos.getLast()[1]) {
            unidos.getLast()[1] = Math.max(unidos.getLast()[1], r[1]); // se pega al último
        } else {
            unidos.add(r.clone()); // hay un hueco: rato nuevo
        }
    }
    return unidos.stream().map(r -> r[0] + "-" + r[1]).toList();
}
// @fin

void main() {
    int[][] xs = {{8, 10}, {1, 3}, {4, 5}, {14, 16}, {2, 6}, {9, 12}};
    IO.println(String.join(" ", une(xs)));
}
