// @mostrar
int[] porCifra(int[] lista, int lugar) {
    int[] inicio = new int[11];
    for (int x : lista) inicio[x / lugar % 10 + 1]++;
    for (int c = 1; c <= 10; c++) inicio[c] += inicio[c - 1]; // dónde empieza cada cifra
    int[] sale = new int[lista.length];
    for (int x : lista) sale[inicio[x / lugar % 10]++] = x;
    return sale;
}

int[] ordenar(int[] lista) {
    int mayor = Arrays.stream(lista).max().getAsInt();
    for (long lugar = 1; mayor >= lugar; lugar *= 10) { // unidades, decenas…
        lista = porCifra(lista, (int) lugar);
    }
    return lista;
}
// @fin

void main() {
    int[] lista = {170, 45, 75, 90, 2, 24, 66};
    lista = ordenar(lista);
    IO.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
