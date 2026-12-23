// @mostrar
void ordenar(int[] lista) {
    int n = lista.length;
    for (int i = 0; i < n - 1; i++) {
        int menor = i;
        for (int j = i + 1; j < n; j++) {
            if (lista[j] < lista[menor]) menor = j; // se guarda la posición
        }
        int t = lista[i];
        lista[i] = lista[menor];
        lista[menor] = t;
    }
}
// @fin

void main() {
    int[] lista = {5, 2, 4, 1, 3};
    ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
