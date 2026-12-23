// @mostrar
List<Integer> orden(int[][] red) {
    var vistos = new boolean[red.length];
    var sale = new ArrayList<Integer>();
    for (int n = 0; n < red.length; n++) {
        if (!vistos[n]) baja(red, n, vistos, sale);
    }
    return sale.reversed(); // se da la vuelta una sola vez
}

void baja(int[][] red, int nodo, boolean[] vistos, List<Integer> sale) {
    vistos[nodo] = true;
    for (int v : red[nodo]) {
        if (!vistos[v]) baja(red, v, vistos, sale);
    }
    sale.add(nodo); // al salir: todo lo que va después ya está
}
// @fin

void main() {
    int[][] g = {{2}, {2, 3}, {4}, {4}, {5}, {}};
    IO.println(orden(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
