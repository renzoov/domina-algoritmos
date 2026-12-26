// @mostrar
long mezcla(String texto) { // un hash de 31 bits, bien revuelto
    long h = 2026;
    for (char letra : texto.toCharArray()) h = (h * 48271 + letra) % 2147483647;
    for (int i = 0; i < 3; i++) h = (h ^ (h >> 15)) * 48271 % 2147483647;
    return h;
}

class CountMin {
    private final long[] mezclas = {48271, 69621, 16807};
    private final int[][] cuentas;

    CountMin(int ancho) { cuentas = new int[mezclas.length][ancho]; }

    private int casilla(String x, int f) { // cada fila mezcla a su manera
        return (int) (mezcla(x) * mezclas[f] % 2147483647 % cuentas[f].length);
    }

    void pasa(String x) {
        for (int f = 0; f < cuentas.length; f++) cuentas[f][casilla(x, f)]++;
    }

    int veces(String x) { // la que menos se ha mezclado con otros
        return IntStream.range(0, cuentas.length).map(f -> cuentas[f][casilla(x, f)]).min().getAsInt();
    }
}
// @fin

void main() {
    var c = new CountMin(6);
    for (var x : "sol sol mar sol luz mar sol pez rio sol flor mar".split(" ")) c.pasa(x);
    IO.println(String.join(" ", Stream.of("sol", "mar", "luz", "nube").map(x -> "" + c.veces(x)).toList()));
}
