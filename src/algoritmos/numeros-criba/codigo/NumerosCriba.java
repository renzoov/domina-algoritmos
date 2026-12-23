// @mostrar
List<Integer> criba(int n) {
    var tachado = new boolean[n + 1]; // empieza todo sin tachar
    var primos = new ArrayList<Integer>();
    for (int p = 2; p <= n; p++) {
        if (tachado[p]) continue;
        primos.add(p);
        for (long m = (long) p * p; m <= n; m += p) tachado[(int) m] = true; // lo de antes ya está tachado
    }
    return primos;
}
// @fin

void main() {
    IO.println(criba(50).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
