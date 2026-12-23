// @mostrar
List<String> elige(int[][] charlas) {
    var orden = charlas.clone();
    Arrays.sort(orden, Comparator.comparingInt(c -> c[1])); // la que antes acaba
    var elegidas = new ArrayList<String>();
    int libre = 0; // desde cuándo estás libre
    for (int[] c : orden) {
        if (c[0] >= libre) {
            elegidas.add(c[0] + "-" + c[1]);
            libre = c[1];
        }
    }
    return elegidas;
}
// @fin

void main() {
    int[][] xs = {{0, 6}, {1, 4}, {4, 8}, {7, 9}, {5, 11}, {8, 12}};
    IO.println(String.join(" ", elige(xs)));
}
