// @mostrar
int cuantos(int[] xs, int k) {
    var vistos = new HashMap<Integer, Integer>(Map.of(0, 1)); // antes de empezar, la suma es 0
    int suma = 0, total = 0;
    for (int x : xs) {
        suma += x;
        total += vistos.getOrDefault(suma - k, 0); // comienzos que dejan justo k
        vistos.merge(suma, 1, Integer::sum);
    }
    return total;
}
// @fin

void main() {
    IO.println(cuantos(new int[]{2, 3, -1, 4, 1, -2}, 4));
}
