// @mostrar
int[] mezclar(int[] a, int[] b) {
    int[] sale = new int[a.length + b.length];
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) sale[k++] = a[i++]; // en un empate, primero el de a
        else sale[k++] = b[j++];
    }
    while (i < a.length) sale[k++] = a[i++]; // solo una de las dos tiene algo
    while (j < b.length) sale[k++] = b[j++];
    return sale;
}
// @fin

void main() {
    int[] r = mezclar(new int[] {2, 5, 8}, new int[] {1, 4, 6, 9});
    IO.println(Arrays.stream(r).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
