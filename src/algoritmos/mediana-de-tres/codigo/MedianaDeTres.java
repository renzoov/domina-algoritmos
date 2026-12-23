// @mostrar
// La posición de la mediana entre el primero, el medio y el último
int elegir(int[] lista) {
    int a = 0, b = lista.length / 2, c = lista.length - 1;
    if (lista[a] > lista[b]) {
        int t = a;
        a = b;
        b = t;
    }
    if (lista[b] > lista[c]) b = lista[c] > lista[a] ? c : a;
    return b;
}
// @fin

void main() {
    IO.println(elegir(new int[] {9, 2, 5, 7, 4}));
    IO.println(elegir(new int[] {1, 2, 3, 4, 5}));
}
