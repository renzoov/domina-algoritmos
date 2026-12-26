// @mostrar
class Red {
    private record Mensaje(int momento, String texto) {}
    private record Cabeza(List<Mensaje> lista, int i) {
        int momento() { return lista.get(i).momento(); }
    }

    private int reloj = 0;
    private final Map<String, List<Mensaje>> mensajes = new HashMap<>(); // en orden
    private final Map<String, Set<String>> siguen = new HashMap<>();

    void sigue(String a, String b) {
        siguen.computeIfAbsent(a, x -> new HashSet<>()).add(b);
    }

    void publica(String quien, String texto) {
        mensajes.computeIfAbsent(quien, x -> new ArrayList<>()).add(new Mensaje(++reloj, texto));
    }

    List<String> linea(String quien, int k) {
        var quienes = new HashSet<>(siguen.getOrDefault(quien, Set.of()));
        quienes.add(quien);
        var cabezas = new PriorityQueue<Cabeza>(Comparator.comparingInt(Cabeza::momento).reversed());
        for (var x : quienes) {
            var xs = mensajes.getOrDefault(x, List.of());
            if (!xs.isEmpty()) cabezas.add(new Cabeza(xs, xs.size() - 1)); // el más nuevo de cada una
        }
        var sale = new ArrayList<String>();
        while (sale.size() < k && !cabezas.isEmpty()) {
            var c = cabezas.poll();
            sale.add(c.lista().get(c.i()).texto());
            if (c.i() > 0) cabezas.add(new Cabeza(c.lista(), c.i() - 1)); // el anterior de la misma
        }
        return sale;
    }
}
// @fin

void main() {
    var r = new Red();
    r.sigue("ana", "luis");
    r.sigue("ana", "eva");
    r.publica("luis", "m1");
    r.publica("eva", "m2");
    r.publica("sara", "m3");
    r.publica("luis", "m4");
    r.publica("ana", "m5");
    IO.println(String.join(" ", r.linea("ana", 3)));
}
