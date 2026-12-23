// @mostrar
record Estado(int a, int b) {}

int jarras(int ca, int cb, int meta) { // ca y cb: lo que cabe en cada una
    var inicio = new Estado(0, 0);
    var dist = new HashMap<Estado, Integer>(Map.of(inicio, 0));
    var cola = new ArrayDeque<Estado>(List.of(inicio));
    while (!cola.isEmpty()) {
        var e = cola.poll();
        int a = e.a(), b = e.b();
        if (a == meta || b == meta) return dist.get(e);
        int x = Math.min(a, cb - b), y = Math.min(b, ca - a); // lo que se puede pasar
        for (var s : List.of(new Estado(ca, b), new Estado(a, cb), new Estado(0, b),
                new Estado(a, 0), new Estado(a - x, b + x), new Estado(a + y, b - y))) {
            if (!dist.containsKey(s)) {
                dist.put(s, dist.get(e) + 1);
                cola.add(s);
            }
        }
    }
    return -1;
}
// @fin

void main() {
    IO.println(jarras(3, 5, 4));
    IO.println(jarras(2, 4, 3));
}
