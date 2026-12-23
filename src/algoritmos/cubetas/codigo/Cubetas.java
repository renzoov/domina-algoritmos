// @mostrar
int[] ordenar(int[] lista) {
    int n = lista.length, tope = 100;
    List<List<Integer>> cubetas = new ArrayList<>();
    for (int i = 0; i < n; i++) cubetas.add(new ArrayList<>());
    for (int x : lista) cubetas.get(x * n / tope).add(x); // de 0 a n - 1
    int[] sale = new int[n];
    int k = 0;
    for (var c : cubetas) {
        Collections.sort(c); // son muy pocos
        for (int x : c) sale[k++] = x;
    }
    return sale;
}
// @fin

void main() {
    int[] lista = {42, 7, 58, 31, 49, 12, 85, 37};
    lista = ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
