// @mostrar
List<Integer> reinas(int n) {
    var columnas = new ArrayList<Integer>(); // columnas.get(f) = dónde está la reina de la fila f
    poner(n, columnas);
    return columnas;
}

boolean poner(int n, List<Integer> columnas) {
    if (columnas.size() == n) return true; // todas puestas
    for (int c = 0; c < n; c++) {
        if (!libre(columnas, c)) continue;
        columnas.add(c); // elegir
        if (poner(n, columnas)) return true; // seguir
        columnas.removeLast(); // deshacer
    }
    return false; // en esta fila no cabe
}

boolean libre(List<Integer> columnas, int c) {
    int f = columnas.size();
    for (int g = 0; g < f; g++) {
        int q = columnas.get(g);
        if (q == c || Math.abs(q - c) == f - g) return false;
    }
    return true;
}
// @fin

void main() {
    IO.println(reinas(4).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(reinas(8).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
