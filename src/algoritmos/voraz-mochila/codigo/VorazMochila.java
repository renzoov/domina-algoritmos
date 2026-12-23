// @mostrar
int llena(int[][] sacos, int caben) { // cada saco: [valor, kilos]
    var orden = sacos.clone();
    Arrays.sort(orden, Comparator.comparingDouble(s -> -(double) s[0] / s[1])); // más valor por kilo, antes
    int total = 0;
    for (int[] s : orden) {
        int lleva = Math.min(s[1], caben); // entero, o el trozo que quepa
        total += s[0] * lleva / s[1]; // aquí sale exacto
        caben -= lleva;
    }
    return total;
}
// @fin

void main() {
    int[][] xs = {{50, 5}, {40, 2}, {18, 6}, {60, 4}};
    IO.println(llena(xs, 10));
}
