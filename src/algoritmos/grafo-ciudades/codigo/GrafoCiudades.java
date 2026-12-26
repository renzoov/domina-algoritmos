// @mostrar
int raiz(int[] jefe, int v) {
    while (jefe[v] != v) v = jefe[v] = jefe[jefe[v]]; // de paso, acorta el camino
    return v;
}

int grupos(int n, int[][] cables) {
    var jefe = IntStream.range(0, n).toArray(); // cada una manda en su grupo
    int cuantos = n;
    for (var c : cables) {
        int a = raiz(jefe, c[0]), b = raiz(jefe, c[1]);
        if (a == b) continue;
        jefe[a] = b; // une dos grupos distintos
        cuantos--;
    }
    return cuantos;
}

int mover(int n, int[][] cables) {
    return cables.length >= n - 1 ? grupos(n, cables) - 1 : -1;
}
// @fin

void main() {
    int[][] cables = {{0, 1}, {1, 2}, {0, 2}, {3, 4}};
    IO.println(grupos(5, cables) + " " + mover(5, cables));
}
