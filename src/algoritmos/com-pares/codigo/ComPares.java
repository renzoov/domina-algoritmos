// @mostrar
long pares(int[] numeros, int k) {
    var vistos = new int[k]; // cuántos han pasado con cada resto
    long total = 0;          // con int se desborda
    for (int x : numeros) {
        int r = x % k;
        total += vistos[(k - r) % k]; // los que completan a x
        vistos[r]++;
    }
    return total;
}
// @fin

void main() {
    IO.println(pares(new int[] {3, 1, 4, 1, 5, 9, 2, 6}, 5));
    IO.println(pares(java.util.stream.IntStream.rangeClosed(1, 200000).toArray(), 5));
}
