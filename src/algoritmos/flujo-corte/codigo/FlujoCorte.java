// @mostrar
List<String> corte(int[][] cabe, int inicio, int fin) {
    int n = cabe.length;
    var resto = Arrays.stream(cabe).map(int[]::clone).toArray(int[][]::new);
    var lado = new boolean[n];
    while (empuja(resto, inicio, fin, lado)) lado = new boolean[n];
    var cortadas = new ArrayList<String>(); // en lado quedan los nodos a los que aún se llega
    for (int a = 0; a < n; a++) {
        for (int b = 0; b < n; b++) if (cabe[a][b] > 0 && lado[a] && !lado[b]) cortadas.add(a + "-" + b);
    }
    return cortadas;
}

boolean empuja(int[][] resto, int nodo, int fin, boolean[] vistos) { // manda un litro, si hay camino
    vistos[nodo] = true;
    if (nodo == fin) return true;
    for (int v = 0; v < resto.length; v++) {
        if (resto[nodo][v] > 0 && !vistos[v] && empuja(resto, v, fin, vistos)) {
            resto[nodo][v]--;
            resto[v][nodo]++;
            return true;
        }
    }
    return false;
}
// @fin

void main() {
    int[][] g = {{0, 9, 6, 0, 0, 0}, {0, 0, 3, 5, 0, 0}, {0, 0, 0, 0, 8, 0}, {0, 0, 0, 0, 0, 7}, {0, 0, 0, 2, 0, 7}, {0, 0, 0, 0, 0, 0}};
    IO.println(String.join(" ", corte(g, 0, 5)));
}
