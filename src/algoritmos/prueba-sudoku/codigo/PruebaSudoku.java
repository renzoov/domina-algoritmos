// @mostrar
List<String> sudoku(int[][] t) { // 0 = vacía
    rellenar(t, 0);
    var filas = new ArrayList<String>();
    for (int[] fila : t) {
        var texto = new StringBuilder();
        for (int x : fila) texto.append(x);
        filas.add(texto.toString());
    }
    return filas;
}

boolean rellenar(int[][] t, int casilla) {
    int n = t.length;
    if (casilla == n * n) return true; // tablero lleno
    int f = casilla / n, c = casilla % n;
    if (t[f][c] != 0) return rellenar(t, casilla + 1); // ya venía puesta
    for (int x = 1; x <= n; x++) {
        if (!cabe(t, f, c, x)) continue;
        t[f][c] = x; // elegir
        if (rellenar(t, casilla + 1)) return true; // seguir
        t[f][c] = 0; // deshacer
    }
    return false;
}

boolean cabe(int[][] t, int f, int c, int x) {
    int n = t.length, lado = (int) Math.sqrt(n); // 2 en el de 4 × 4, 3 en el de 9 × 9
    for (int i = 0; i < n; i++) {
        int cuadro = t[f - f % lado + i / lado][c - c % lado + i % lado];
        if (t[f][i] == x || t[i][c] == x || cuadro == x) return false;
    }
    return true;
}
// @fin

void main() {
    int[][] t = {{1, 0, 0, 0}, {0, 0, 3, 0}, {0, 4, 0, 0}, {0, 0, 0, 2}};
    IO.println(String.join(" ", sudoku(t)));
}
