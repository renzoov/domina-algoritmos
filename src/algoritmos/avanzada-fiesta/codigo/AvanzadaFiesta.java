// @mostrar
record Noche(int va, int noVa) {}

int fiesta(int[][] hijos, int[] alegria) {
    var todos = mira(hijos, alegria, 0);
    return Math.max(todos.va(), todos.noVa());
}

Noche mira(int[][] hijos, int[] alegria, int i) { // devuelve dos números: si va i, y si no va
    int va = alegria[i], noVa = 0;
    for (int h : hijos[i]) {
        var abajo = mira(hijos, alegria, h);
        va += abajo.noVa(); // si va el jefe, este se queda en casa
        noVa += Math.max(abajo.va(), abajo.noVa()); // si no, lo que más convenga
    }
    return new Noche(va, noVa);
}
// @fin

void main() {
    int[][] hijos = {{1, 2}, {3, 4}, {5}, {}, {}, {}};
    var alegria = new int[]{3, 9, 4, 2, 3, 8};
    IO.println(fiesta(hijos, alegria));
}
