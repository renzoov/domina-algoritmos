// @mostrar
void ordenar(int[] lista) {
    int n = lista.length;
    for (int salto = n / 2; salto > 0; salto /= 2) {
        for (int i = salto; i < n; i++) {
            int valor = lista[i];
            int j = i;
            while (j >= salto && lista[j - salto] > valor) {
                lista[j] = lista[j - salto];
                j -= salto;
            }
            lista[j] = valor;
        }
    }
}
// @fin

void main() {
    int[] lista = {8, 5, 3, 7, 1, 6, 2, 4};
    ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
