// @mostrar
int buscar(int[] lista, int buscado) {
    for (int i = 0; i < lista.length; i++) {
        if (lista[i] == buscado) return i;
    }
    return -1;
}
// @fin

void main() {
    int[] numeros = {7, 3, 8, 9, 2, 5};
    IO.println(buscar(numeros, 9));
    IO.println(buscar(numeros, 6));
}
