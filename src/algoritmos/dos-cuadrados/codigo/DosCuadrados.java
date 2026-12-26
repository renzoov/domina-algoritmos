// @mostrar
int[] cuadrados(int[] xs) {
    var sale = new int[xs.length];
    int i = 0, j = xs.length - 1;
    for (int k = xs.length - 1; k >= 0; k--) { // se llena desde el final
        int x = Math.abs(xs[i]) > Math.abs(xs[j]) ? xs[i++] : xs[j--]; // el mayor está en una de las puntas
        sale[k] = x * x;
    }
    return sale;
}
// @fin

void main() {
    IO.println(String.join(" ", Arrays.stream(cuadrados(new int[]{-7, -2, 0, 3, 5})).mapToObj(String::valueOf).toList()));
}
