// @mostrar
long mezcla(String texto) { // de juguete: en serio se usa SHA-256
    long h = 2026;
    for (char letra : texto.toCharArray()) h = (h * 48271 + letra) % 2147483647;
    return h;
}

List<long[]> arbol(String... bloques) {
    var niveles = new ArrayList<long[]>();
    niveles.add(Arrays.stream(bloques).mapToLong(this::mezcla).toArray()); // abajo, un hash por bloque
    while (niveles.getLast().length > 1) {
        var n = niveles.getLast();
        var sube = new long[(n.length + 1) / 2];
        for (int i = 0; i < n.length; i += 2) sube[i / 2] = mezcla(n[i] + "," + n[Math.min(i + 1, n.length - 1)]);
        niveles.add(sube);
    }
    return niveles; // arriba, uno solo: la raíz
}

void distintos(List<long[]> a, List<long[]> b, int nivel, int i, List<Integer> sale) {
    if (i >= a.get(nivel).length || a.get(nivel)[i] == b.get(nivel)[i]) return; // iguales: no hace falta mirar debajo
    if (nivel == 0) {
        sale.add(i);
        return;
    }
    distintos(a, b, nivel - 1, 2 * i, sale);
    distintos(a, b, nivel - 1, 2 * i + 1, sale);
}
// @fin

void main() {
    var a = arbol("pan sal sol mar luz pez rio uva".split(" "));
    var b = arbol("pan sal sol mar luz pes rio uva".split(" "));
    IO.println(a.getLast()[0] == b.getLast()[0] ? "si" : "no");
    var sale = new ArrayList<Integer>();
    distintos(a, b, a.size() - 1, 0, sale);
    IO.println(String.join(" ", sale.stream().map(String::valueOf).toList()));
}
