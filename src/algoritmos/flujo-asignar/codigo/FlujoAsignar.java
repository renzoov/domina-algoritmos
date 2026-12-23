// @mostrar
int[] asigna(int[][] costo) {
    int n = costo.length;
    var dueno = new int[n];
    Arrays.fill(dueno, -1);
    for (int nueva = 0; nueva < n; nueva++) { // llega una persona
        var sube = costo[nueva].clone(); // lo que sube el total si se ocupa cada tarea
        var viene = new int[n];
        Arrays.fill(viene, -1);
        for (boolean cambia = true; cambia; ) { // Bellman-Ford
            cambia = false;
            for (int t = 0; t < n; t++) {
                if (dueno[t] == -1) continue;
                int p = dueno[t]; // ¿y si p deja la t y pasa a la u?
                for (int u = 0; u < n; u++) {
                    int total = sube[t] - costo[p][t] + costo[p][u];
                    if (total < sube[u]) {
                        sube[u] = total;
                        viene[u] = t;
                        cambia = true;
                    }
                }
            }
        }
        int t = -1; // la tarea libre que menos sube
        for (int u = 0; u < n; u++) if (dueno[u] == -1 && (t < 0 || sube[u] < sube[t])) t = u;
        for (; viene[t] != -1; t = viene[t]) dueno[t] = dueno[viene[t]]; // se hacen los cambios
        dueno[t] = nueva;
    }
    return dueno;
}
// @fin

void main() {
    int[][] g = {{1, 2, 6}, {2, 6, 7}, {5, 4, 6}};
    IO.println(Arrays.stream(asigna(g)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
