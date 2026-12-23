// @mostrar
// Ordena la lista y devuelve cuántas inversiones tenía
long contar(int[] lista) {
    if (lista.length < 2) return 0;
    int[] a = Arrays.copyOfRange(lista, 0, lista.length / 2);
    int[] b = Arrays.copyOfRange(lista, lista.length / 2, lista.length);
    long total = contar(a) + contar(b);
    int i = 0, j = 0;
    for (int k = 0; k < lista.length; k++) {
        if (j == b.length || (i < a.length && a[i] <= b[j])) lista[k] = a[i++];
        else {
            lista[k] = b[j++];
            total += a.length - i; // adelanta a todos los que quedan en a
        }
    }
    return total;
}
// @fin

void main() {
    IO.println(contar(new int[] {5, 2, 4, 1, 3}));
    IO.println(contar(new int[] {1, 2, 3}));
}
