// @mostrar
int[] termina(int[][] red, int[] dura) {
    var faltan = new int[red.length];
    for (int[] vecinos : red) for (int v : vecinos) faltan[v]++;
    var fin = dura.clone(); // si no espera a nadie, acaba en lo que dura
    var cola = new ArrayDeque<Integer>();
    for (int n = 0; n < red.length; n++) if (faltan[n] == 0) cola.add(n);
    while (!cola.isEmpty()) {
        int nodo = cola.poll(); // su fin ya es definitivo
        for (int v : red[nodo]) {
            fin[v] = Math.max(fin[v], fin[nodo] + dura[v]); // espera al más tardío
            if (--faltan[v] == 0) cola.add(v);
        }
    }
    return fin;
}
// @fin

void main() {
    int[][] g = {{2}, {2, 3}, {4}, {4}, {5}, {}};
    var d = new int[]{3, 2, 4, 1, 2, 5};
    IO.println(Arrays.stream(termina(g, d)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
