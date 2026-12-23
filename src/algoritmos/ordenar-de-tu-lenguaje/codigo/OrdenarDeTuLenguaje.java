// @mostrar
int[] enOrden(int[] lista) {
    int[] copia = lista.clone(); // Arrays.sort cambia el arreglo
    Arrays.sort(copia);
    return copia;
}
// @fin

String texto(int[] xs) {
    return Arrays.stream(xs).mapToObj(String::valueOf).collect(Collectors.joining(" "));
}

void main() {
    int[] lista = {5, 10, 1, 9};
    IO.println(texto(enOrden(lista)));
    IO.println(texto(lista));
}
