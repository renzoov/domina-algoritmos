// @mostrar
class Bolsa {
    private final List<Integer> xs = new ArrayList<>(); // los elementos, sin huecos
    private final Map<Integer, Integer> donde = new HashMap<>(); // elemento -> su posición en xs
    private final Random azar = new Random();

    boolean meter(int x) {
        if (donde.containsKey(x)) return false;
        donde.put(x, xs.size());
        xs.add(x);
        return true;
    }

    boolean sacar(int x) {
        Integer i = donde.remove(x);
        if (i == null) return false;
        int ultimo = xs.removeLast(); // quitar el último es barato
        if (ultimo != x) {
            xs.set(i, ultimo); // y tapa el hueco
            donde.put(ultimo, i);
        }
        return true;
    }

    int alAzar() {
        return xs.get(azar.nextInt(xs.size()));
    }
}
// @fin

void main() {
    var b = new Bolsa();
    IO.println((b.meter(5) ? "si" : "no") + " " + (b.meter(7) ? "si" : "no") + " " + (b.meter(5) ? "si" : "no"));
    IO.println((b.sacar(5) ? "si" : "no") + " " + b.alAzar());
}
