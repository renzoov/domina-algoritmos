// @mostrar
int[] grupos(int[][] red) {
    int n = red.length;
    var alReves = new ArrayList<List<Integer>>();
    for (int x = 0; x < n; x++) alReves.add(new ArrayList<>());
    for (int a = 0; a < n; a++) for (int b : red[a]) alReves.get(b).add(a);

    var vistos = new boolean[n];
    var sale = new ArrayList<Integer>();
    for (int x = 0; x < n; x++) if (!vistos[x]) primera(red, x, vistos, sale);

    var grupo = new int[n];
    Arrays.fill(grupo, -1);
    int k = 0;
    for (int inicio : sale.reversed()) { // del último que salió al primero
        if (grupo[inicio] != -1) continue;
        grupo[inicio] = k;
        var pila = new ArrayDeque<Integer>(List.of(inicio));
        while (!pila.isEmpty()) { // con las flechas al revés
            for (int v : alReves.get(pila.pop())) {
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

void primera(int[][] red, int x, boolean[] vistos, List<Integer> sale) {
    vistos[x] = true;
    for (int v : red[x]) if (!vistos[v]) primera(red, v, vistos, sale);
    sale.add(x); // apunta cada nodo al salir
}
// @fin

void main() {
    int[][] g = {{1}, {2, 4}, {0, 3}, {4}, {5}, {3, 6}, {7}, {6}};
    IO.println(Arrays.stream(grupos(g)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
