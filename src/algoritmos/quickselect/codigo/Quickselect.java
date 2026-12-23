// @mostrar
int particion(int[] lista, int desde, int hasta) {
    cambia(lista, desde + (hasta - desde) / 2, hasta); // el pivote, del medio al final
    int i = desde;
    for (int j = desde; j < hasta; j++) {
        if (lista[j] < lista[hasta]) cambia(lista, i++, j);
    }
    cambia(lista, i, hasta);
    return i;
}

void cambia(int[] lista, int a, int b) {
    int t = lista[a];
    lista[a] = lista[b];
    lista[b] = t;
}

int kMenor(int[] lista, int k) {
    int desde = 0, hasta = lista.length - 1;
    while (true) {
        int p = particion(lista, desde, hasta);
        if (p == k - 1) return lista[p];
        if (p < k - 1) desde = p + 1; // está a la derecha
        else hasta = p - 1; // está a la izquierda
    }
}
// @fin

void main() {
    IO.println(kMenor(new int[] {6, 2, 8, 1, 7, 3, 4}, 3));
    IO.println(kMenor(new int[] {6, 2, 8, 1, 7, 3, 4}, 6));
}
