// @mostrar
class Limitador {
    private record Cubo(double fichas, double antes) {}

    private final Map<String, Cubo> cubos = new HashMap<>();
    private final double caben, porSegundo;

    Limitador(double caben, double porSegundo) {
        this.caben = caben;
        this.porSegundo = porSegundo;
    }

    boolean dejaPasar(String quien, double ahora) {
        var c = cubos.getOrDefault(quien, new Cubo(caben, ahora));
        double fichas = Math.min(caben, c.fichas() + (ahora - c.antes()) * porSegundo); // las que han caído desde entonces
        boolean pasa = fichas >= 1;
        cubos.put(quien, new Cubo(pasa ? fichas - 1 : fichas, ahora)); // pasar gasta una
        return pasa;
    }
}
// @fin

void main() {
    var l = new Limitador(3, 1);
    var sale = new ArrayList<String>();
    for (int t : new int[]{0, 0, 0, 0, 1, 1, 5}) sale.add(l.dejaPasar("ana", t) ? "si" : "no");
    IO.println(String.join(" ", sale));
}
