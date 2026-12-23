// @mostrar
int[] componentes(int[][] red) {
    var grupo = new int[red.length];
    Arrays.fill(grupo, -1); // -1: todavía sin grupo
    int k = 0;
    for (int inicio = 0; inicio < red.length; inicio++) {
        if (grupo[inicio] != -1) continue; // ya lo alcanzó otro
        grupo[inicio] = k;
        var pila = new ArrayDeque<Integer>(List.of(inicio));
        while (!pila.isEmpty()) { // todo lo que se alcanza es del grupo k
            for (int v : red[pila.pop()]) {
                if (grupo[v] == -1) {
                    grupo[v] = k;
                    pila.push(v);
                }
            }
        }
        k++;
    }
    return grupo;
}
// @fin

void main() {
    int[][] g = {{1, 2}, {0, 2}, {0, 1, 3}, {2}, {5}, {4, 6}, {5}, {}, {}};
    IO.println(Arrays.stream(componentes(g)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
