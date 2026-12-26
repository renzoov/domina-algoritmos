// @mostrar
static final int VENTANA = 32, MINIMO = 3;

record Pieza(int atras, int largo, char letra) {} // si atras es 0, es una letra

List<Pieza> comprime(String t) {
    var piezas = new ArrayList<Pieza>();
    for (int i = 0; i < t.length();) {
        int mejor = 0, atras = 0;
        for (int j = Math.max(0, i - VENTANA); j < i; j++) { // cada comienzo ya leído
            int k = 0;
            while (i + k < t.length() && t.charAt(j + k) == t.charAt(i + k)) k++;
            if (k > mejor) { mejor = k; atras = i - j; }
        }
        if (mejor >= MINIMO) {
            piezas.add(new Pieza(atras, mejor, ' ')); // vuelve «atras» y copia «mejor»
            i += mejor;
        } else piezas.add(new Pieza(0, 1, t.charAt(i++))); // la letra tal cual
    }
    return piezas;
}

String descomprime(List<Pieza> piezas) {
    var sale = new StringBuilder();
    for (var p : piezas) {
        if (p.atras() == 0) sale.append(p.letra());
        else for (int k = 0; k < p.largo(); k++) // de una en una: puede pisarse
            sale.append(sale.charAt(sale.length() - p.atras()));
    }
    return sale.toString();
}
// @fin

void main() {
    var c = comprime("tres tristes tigres");
    var ver = new StringBuilder();
    for (var p : c) ver.append(p.atras() == 0 ? "" + p.letra() : "(" + p.atras() + "," + p.largo() + ")");
    IO.println(ver);
    IO.println(descomprime(c));
}
