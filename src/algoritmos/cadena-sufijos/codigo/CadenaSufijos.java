// @mostrar
List<Integer> arregloDeSufijos(String t) {
    var s = new ArrayList<Integer>();
    for (int i = 0; i < t.length(); i++) s.add(i);
    s.sort(Comparator.comparing(i -> t.substring(i))); // posiciones, ordenadas por su sufijo
    return s;
}

int primero(String t, List<Integer> sufijos, String patron, int minimo) { // búsqueda binaria
    int izq = 0, der = sufijos.size();
    while (izq < der) {
        int m = (izq + der) / 2, i = sufijos.get(m);
        var trozo = t.substring(i, Math.min(t.length(), i + patron.length()));
        if (Integer.signum(trozo.compareTo(patron)) >= minimo) der = m;
        else izq = m + 1;
    }
    return izq;
}

List<Integer> buscar(String t, List<Integer> sufijos, String patron) {
    int desde = primero(t, sufijos, patron, 0); // el primero igual o mayor
    int hasta = primero(t, sufijos, patron, 1); // el primero mayor
    return sufijos.subList(desde, hasta).stream().sorted().toList(); // los del patrón están juntos
}
// @fin

void main() {
    var t = "banana";
    var s = arregloDeSufijos(t);
    IO.println(String.join(" ", s.stream().map(String::valueOf).toList()));
    IO.println(String.join(" ", buscar(t, s, "ana").stream().map(String::valueOf).toList()));
}
