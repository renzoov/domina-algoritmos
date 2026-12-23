// @mostrar
int[] ordenar(int[] lista) {
    int mayor = Arrays.stream(lista).max().getAsInt();
    int[] veces = new int[mayor + 1]; // una casilla por valor
    for (int x : lista) veces[x]++;
    int[] sale = new int[lista.length];
    int k = 0;
    for (int valor = 0; valor <= mayor; valor++) {
        for (int i = 0; i < veces[valor]; i++) sale[k++] = valor;
    }
    return sale;
}
// @fin

void main() {
    int[] lista = {3, 0, 2, 3, 0, 5};
    lista = ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
