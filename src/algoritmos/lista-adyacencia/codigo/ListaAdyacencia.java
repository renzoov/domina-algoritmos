// @mostrar
class Red {
    List<List<Integer>> v = new ArrayList<>(); // una lista por nodo

    Red(int n) {
        for (int i = 0; i < n; i++) v.add(new ArrayList<>());
    }

    void une(int a, int b) { // en los dos sentidos
        v.get(a).add(b);
        v.get(b).add(a);
    }

    List<Integer> vecinos(int a) { return v.get(a); } // ya están juntos
}
// @fin

void main() {
    var g = new Red(5);
    g.une(0, 1);
    g.une(0, 2);
    g.une(1, 2);
    g.une(1, 3);
    g.une(3, 4);
    IO.println(g.vecinos(1).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(g.vecinos(4).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
