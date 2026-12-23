// @mostrar
boolean mitades(int[] xs) {
    int total = Arrays.stream(xs).sum();
    if (total % 2 == 1) return false; // impar: imposible
    int meta = total / 2;
    var sePuede = new boolean[meta + 1];
    sePuede[0] = true; // al principio, solo la suma 0
    for (int x : xs) {
        for (int s = meta; s >= x; s--) { // de derecha a izquierda
            if (sePuede[s - x]) sePuede[s] = true;
        }
    }
    return sePuede[meta];
}
// @fin

void main() {
    var xs = new int[]{7, 5, 4, 2};
    var ys = new int[]{7, 5, 4};
    IO.println(mitades(xs) ? "si" : "no");
    IO.println(mitades(ys) ? "si" : "no");
}
