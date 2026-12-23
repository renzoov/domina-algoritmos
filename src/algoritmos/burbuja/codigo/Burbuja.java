// @mostrar
void ordenar(int[] lista) {
    for (int fin = lista.length - 1; fin > 0; fin--) {
        boolean cambios = false;
        for (int i = 0; i < fin; i++) {
            if (lista[i] > lista[i + 1]) {
                int t = lista[i];
                lista[i] = lista[i + 1];
                lista[i + 1] = t;
                cambios = true;
            }
        }
        if (!cambios) return; // una pasada limpia: ya está
    }
}
// @fin

void main() {
    int[] lista = {5, 2, 4, 1, 3};
    ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
