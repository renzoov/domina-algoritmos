// @mostrar
int flujoMaximo(int[][] cabe, int inicio, int fin) {
    var resto = Arrays.stream(cabe).map(int[]::clone).toArray(int[][]::new); // lo que aún cabe
    int total = 0, pasa;
    while ((pasa = empuja(resto, inicio, fin, Integer.MAX_VALUE, new boolean[cabe.length])) > 0) {
        total += pasa;
    }
    return total;
}

int empuja(int[][] resto, int nodo, int fin, int agua, boolean[] vistos) {
    if (nodo == fin) return agua;
    vistos[nodo] = true;
    for (int v = 0; v < resto.length; v++) {
        if (resto[nodo][v] == 0 || vistos[v]) continue;
        int pasa = empuja(resto, v, fin, Math.min(agua, resto[nodo][v]), vistos);
        if (pasa > 0) {
            resto[nodo][v] -= pasa;
            resto[v][nodo] += pasa; // se podrá devolver
            return pasa;
        }
    }
    return 0;
}
// @fin

void main() {
    int[][] g = {{0, 3, 3, 0}, {0, 0, 3, 3}, {0, 0, 0, 3}, {0, 0, 0, 0}};
    IO.println(flujoMaximo(g, 0, 3));
}
