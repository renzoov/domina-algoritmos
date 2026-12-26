// @mostrar
String masGente(int[][] visitas) {
    var cambios = new ArrayList<int[]>();
    for (var v : visitas) {
        cambios.add(new int[]{v[0], 1});
        cambios.add(new int[]{v[1], -1});
    }
    cambios.sort(Comparator.<int[]>comparingInt(c -> c[0]).thenComparingInt(c -> c[1])); // a la misma hora, salen antes
    int dentro = 0, mejor = 0, cuando = 0;
    for (var c : cambios) {
        dentro += c[1];
        if (dentro > mejor) {
            mejor = dentro;
            cuando = c[0];
        }
    }
    return mejor + " " + cuando;
}
// @fin

void main() {
    IO.println(masGente(new int[][]{{9, 12}, {10, 11}, {11, 14}, {11, 13}, {13, 15}}));
}
