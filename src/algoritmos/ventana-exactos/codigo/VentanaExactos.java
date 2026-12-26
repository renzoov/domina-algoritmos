// @mostrar
int hasta(int[] xs, int k) { // tramos con k distintos o menos
    var dentro = new HashMap<Integer, Integer>();
    int izq = 0, total = 0;
    for (int der = 0; der < xs.length; der++) {
        dentro.merge(xs[der], 1, Integer::sum);
        while (dentro.size() > k) {
            dentro.computeIfPresent(xs[izq++], (x, n) -> n == 1 ? null : n - 1); // con null se borra
        }
        total += der - izq + 1; // los que acaban aquí
    }
    return total;
}

int justo(int[] xs, int k) {
    return hasta(xs, k) - hasta(xs, k - 1); // exactamente k
}
// @fin

void main() {
    IO.println(justo(new int[]{1, 1, 2, 3, 3}, 2));
}
