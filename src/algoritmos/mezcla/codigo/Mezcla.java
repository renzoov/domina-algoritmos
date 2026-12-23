// @mostrar
int[] ordenar(int[] lista) {
    if (lista.length < 2) return lista; // uno solo ya está en orden
    int medio = lista.length / 2;
    int[] a = ordenar(Arrays.copyOfRange(lista, 0, medio));
    int[] b = ordenar(Arrays.copyOfRange(lista, medio, lista.length));
    return mezclar(a, b);
}

int[] mezclar(int[] a, int[] b) {
    int[] sale = new int[a.length + b.length];
    int i = 0, j = 0;
    for (int k = 0; k < sale.length; k++) {
        if (j == b.length || (i < a.length && a[i] <= b[j])) sale[k] = a[i++];
        else sale[k] = b[j++];
    }
    return sale;
}
// @fin

void main() {
    int[] lista = {6, 3, 8, 1, 7, 2, 5, 4};
    lista = ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
