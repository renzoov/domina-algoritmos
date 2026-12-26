// @mostrar
List<Set<Integer>> necesarios(int n, int[][] requisitos) {
    var abre = new ArrayList<List<Integer>>(); // qué cursos abre cada uno
    var previos = new ArrayList<Set<Integer>>(); // todo lo que hace falta para cada uno
    for (int c = 0; c < n; c++) {
        abre.add(new ArrayList<>());
        previos.add(new HashSet<>());
    }
    var faltan = new int[n];
    for (var r : requisitos) {
        abre.get(r[0]).add(r[1]);
        faltan[r[1]]++;
    }
    var listos = new ArrayList<Integer>();
    for (int c = 0; c < n; c++) if (faltan[c] == 0) listos.add(c);
    for (int i = 0; i < listos.size(); i++) { // la lista crece mientras se recorre
        int c = listos.get(i);
        for (int d : abre.get(c)) {
            previos.get(d).addAll(previos.get(c)); // hereda lo de c…
            previos.get(d).add(c); // …y el propio c
            if (--faltan[d] == 0) listos.add(d);
        }
    }
    return listos.size() == n ? previos : null; // null: se piden en círculo
}
// @fin

void main() {
    var p = necesarios(5, new int[][]{{0, 1}, {1, 3}, {0, 2}, {3, 4}});
    IO.println((p.get(4).contains(0) ? "si" : "no") + " " + (p.get(4).contains(2) ? "si" : "no"));
}
