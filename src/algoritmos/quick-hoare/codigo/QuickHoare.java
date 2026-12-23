// @mostrar
int particion(int[] lista, int desde, int hasta) {
    int pivote = lista[desde + (hasta - desde) / 2];
    int i = desde, j = hasta;
    while (true) {
        while (lista[i] < pivote) i++;
        while (lista[j] > pivote) j--;
        if (i >= j) return j; // el corte va después de j
        int t = lista[i];
        lista[i++] = lista[j];
        lista[j--] = t;
    }
}

void ordenar(int[] lista, int desde, int hasta) {
    if (desde >= hasta) return;
    int corte = particion(lista, desde, hasta);
    ordenar(lista, desde, corte); // corte incluido
    ordenar(lista, corte + 1, hasta);
}

void ordenar(int[] lista) {
    ordenar(lista, 0, lista.length - 1);
}
// @fin

void main() {
    int[] lista = {6, 2, 8, 4, 7, 3, 1};
    ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
