// @mostrar
enum Estado { NUEVO, EN_MARCHA, TERMINADO }

boolean hayCiclo(int[][] red) {
    var estado = new Estado[red.length];
    Arrays.fill(estado, Estado.NUEVO);
    for (int n = 0; n < red.length; n++) {
        if (estado[n] == Estado.NUEVO && baja(red, n, estado)) return true;
    }
    return false;
}

boolean baja(int[][] red, int nodo, Estado[] estado) {
    estado[nodo] = Estado.EN_MARCHA;
    for (int v : red[nodo]) {
        if (estado[v] == Estado.EN_MARCHA) return true; // está en el camino que nos trajo aquí
        if (estado[v] == Estado.NUEVO && baja(red, v, estado)) return true;
    }
    estado[nodo] = Estado.TERMINADO;
    return false;
}
// @fin

void main() {
    int[][] g = {{1}, {2, 3}, {4}, {4}, {1}};
    int[][] h = {{1}, {2, 3}, {4}, {4}, {}};
    IO.println(hayCiclo(g) ? "si" : "no");
    IO.println(hayCiclo(h) ? "si" : "no");
}
