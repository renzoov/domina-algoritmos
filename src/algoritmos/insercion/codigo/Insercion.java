// @mostrar
void ordenar(int[] lista) {
    for (int i = 1; i < lista.length; i++) {
        int valor = lista[i];
        int j = i;
        while (j > 0 && lista[j - 1] > valor) {
            lista[j] = lista[j - 1]; // el mayor se corre
            j--;
        }
        lista[j] = valor;
    }
}
// @fin

void main() {
    int[] lista = {5, 2, 4, 1, 3};
    ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
