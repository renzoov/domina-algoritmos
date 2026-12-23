// @mostrar
int[] ordenar(int[] lista) {
    if (lista.length < 2) return lista;
    int[] resto = Arrays.copyOf(lista, lista.length - 1);
    int pivote = lista[lista.length - 1];
    int[] menores = ordenar(Arrays.stream(resto).filter(x -> x < pivote).toArray());
    int[] mayores = ordenar(Arrays.stream(resto).filter(x -> x >= pivote).toArray());
    int[] sale = Arrays.copyOf(menores, lista.length);
    sale[menores.length] = pivote;
    System.arraycopy(mayores, 0, sale, menores.length + 1, mayores.length);
    return sale;
}
// @fin

void main() {
    int[] lista = {6, 2, 8, 1, 7, 3, 4};
    lista = ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
