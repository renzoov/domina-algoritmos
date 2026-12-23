// @mostrar
void ordenar(int[] lista, int desde, int hasta) {
    if (desde >= hasta) return;
    int pivote = lista[desde + (hasta - desde) / 2];
    int a = desde, i = desde, b = hasta;
    while (i <= b) {
        int x = lista[i];
        if (x < pivote) {
            lista[i++] = lista[a];
            lista[a++] = x;
        } else if (x > pivote) {
            lista[i] = lista[b]; // i no avanza: falta mirarlo
            lista[b--] = x;
        } else i++;
    }
    ordenar(lista, desde, a - 1);
    ordenar(lista, b + 1, hasta); // los iguales no se tocan
}

void ordenar(int[] lista) {
    ordenar(lista, 0, lista.length - 1);
}
// @fin

void main() {
    int[] lista = {4, 1, 4, 7, 4, 2, 6};
    ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
