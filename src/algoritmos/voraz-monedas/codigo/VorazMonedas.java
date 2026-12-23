// @mostrar
List<Integer> cambio(int[] monedas, int falta) { // monedas de mayor a menor
    var devueltas = new ArrayList<Integer>();
    for (int m : monedas) {
        while (falta >= m) { // mientras quepa la más grande
            devueltas.add(m);
            falta -= m;
        }
    }
    return devueltas;
}
// @fin

void main() {
    var xs = new int[]{50, 20, 10, 5, 2, 1};
    var ys = new int[]{4, 3, 1};
    IO.println(cambio(xs, 88).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(cambio(ys, 6).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
