// @mostrar
int particion(int[] lista, int desde, int hasta) {
    int pivote = lista[hasta];
    int i = desde; // aquí irá el próximo menor
    for (int j = desde; j < hasta; j++) {
        if (lista[j] < pivote) cambia(lista, i++, j);
    }
    cambia(lista, i, hasta);
    return i; // el sitio del pivote
}

void cambia(int[] lista, int a, int b) {
    int t = lista[a];
    lista[a] = lista[b];
    lista[b] = t;
}

void ordenar(int[] lista, int desde, int hasta) {
    if (desde >= hasta) return;
    int p = particion(lista, desde, hasta);
    ordenar(lista, desde, p - 1);
    ordenar(lista, p + 1, hasta);
}

void ordenar(int[] lista) {
    ordenar(lista, 0, lista.length - 1);
}
// @fin

void main() {
    int[] lista = {6, 2, 8, 1, 7, 3, 4};
    ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
