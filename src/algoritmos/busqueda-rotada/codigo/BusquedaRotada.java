// @mostrar
int buscar(int[] lista, int x) {
    int izq = 0, der = lista.length - 1;
    while (izq <= der) {
        int medio = izq + (der - izq) / 2;
        if (lista[medio] == x) return medio;
        if (lista[izq] <= lista[medio]) { // izquierda en orden
            if (lista[izq] <= x && x < lista[medio]) der = medio - 1;
            else izq = medio + 1;
        } else { // derecha en orden
            if (lista[medio] < x && x <= lista[der]) izq = medio + 1;
            else der = medio - 1;
        }
    }
    return -1;
}
// @fin

void main() {
    int[] lista = {30, 40, 50, 60, 5, 10, 20};
    IO.println(buscar(lista, 10));
    IO.println(buscar(lista, 7));
}
