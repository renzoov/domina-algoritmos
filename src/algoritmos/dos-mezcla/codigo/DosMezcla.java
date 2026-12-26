// @mostrar
void mezcla(int[] a, int n, int[] b) { // a tiene n datos, y detrás hueco para b
    int i = n - 1, j = b.length - 1;
    for (int k = a.length - 1; j >= 0; k--) { // desde el final, mientras quede algo en b
        a[k] = i >= 0 && a[i] > b[j] ? a[i--] : b[j--];
    }
}
// @fin

void main() {
    int[] a = {1, 4, 7, 0, 0, 0};
    mezcla(a, 3, new int[]{2, 5, 6});
    IO.println(String.join(" ", Arrays.stream(a).mapToObj(String::valueOf).toList()));
}
