// @mostrar
static final Map<String, List<Integer>> FLECHAS =
    Map.of("0a", List.of(0, 1), "0b", List.of(0), "1b", List.of(2)); // con la a, del 0 salen dos
static final int FINAL = 2;

Set<Integer> avanza(Set<Integer> estados, char c) { // todos los sitios donde se puede estar
    var nuevos = new HashSet<Integer>();
    for (int e : estados) nuevos.addAll(FLECHAS.getOrDefault("" + e + c, List.of()));
    return nuevos;
}

boolean acepta(String texto) {
    var estados = Set.of(0);
    for (char c : texto.toCharArray()) estados = avanza(estados, c);
    return estados.contains(FINAL); // basta con que uno acepte
}

int determinista() { // cada conjunto distinto será un estado
    var vistos = new HashSet<Set<Integer>>(Set.of(Set.of(0)));
    var porVer = new ArrayDeque<Set<Integer>>(vistos);
    while (!porVer.isEmpty()) {
        var s = porVer.pop();
        for (char c : new char[]{'a', 'b'}) {
            var t = avanza(s, c);
            if (vistos.add(t)) porVer.push(t);
        }
    }
    return vistos.size();
}
// @fin

void main() {
    IO.println(acepta("aab") ? "si" : "no");
    IO.println(acepta("aba") ? "si" : "no");
    IO.println(determinista());
}
