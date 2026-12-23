// @mostrar
int[] ordenar(int[] lista) {
    int n = lista.length;
    int[] origen = lista.clone(), destino = new int[n];
    for (int tam = 1; tam < n; tam *= 2) {
        for (int desde = 0; desde < n; desde += 2 * tam) {
            int medio = Math.min(desde + tam, n), fin = Math.min(desde + 2 * tam, n);
            int i = desde, j = medio;
            for (int k = desde; k < fin; k++) {
                if (j == fin || (i < medio && origen[i] <= origen[j])) destino[k] = origen[i++];
                else destino[k] = origen[j++];
            }
        }
        int[] t = origen; // cambian de papel
        origen = destino;
        destino = t;
    }
    return origen;
}
// @fin

void main() {
    int[] lista = {6, 3, 8, 1, 7};
    lista = ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
