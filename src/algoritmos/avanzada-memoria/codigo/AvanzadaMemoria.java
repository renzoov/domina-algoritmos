// @mostrar
int mochila(int[][] cajas, int caben) { // una sola fila
    var d = new int[caben + 1];
    for (int[] caja : cajas) {
        int kilos = caja[0], valor = caja[1];
        for (int c = caben; c >= kilos; c--) { // de derecha a izquierda
            d[c] = Math.max(d[c], valor + d[c - kilos]);
        }
    }
    return d[caben];
}

int comun(String a, String b) { // dos filas: la de arriba y la que se escribe
    var arriba = new int[b.length() + 1];
    for (char x : a.toCharArray()) {
        var fila = new int[b.length() + 1];
        for (int c = 1; c <= b.length(); c++) {
            fila[c] = x == b.charAt(c - 1) ? arriba[c - 1] + 1 : Math.max(arriba[c], fila[c - 1]);
        }
        arriba = fila;
    }
    return arriba[b.length()];
}
// @fin

void main() {
    int[][] cs = {{1, 1}, {3, 4}, {4, 5}, {5, 7}};
    IO.println(mochila(cs, 7));
    IO.println(comun("GASTO", "GATOS"));
}
