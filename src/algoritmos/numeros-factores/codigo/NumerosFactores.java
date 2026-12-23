// @mostrar
List<Integer> factores(int n) {
    var primos = new ArrayList<Integer>();
    for (int p = 2; (long) p * p <= n; p++) { // n va bajando, y la raíz también
        while (n % p == 0) {
            primos.add(p);
            n /= p;
        }
    }
    if (n > 1) primos.add(n); // lo que queda es primo
    return primos;
}
// @fin

void main() {
    IO.println(factores(360).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(factores(84).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
