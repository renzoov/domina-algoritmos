// @mostrar
List<Integer> ciclo(int[][] red) {
    var enMarcha = new ArrayList<Integer>(); // el camino actual
    var terminados = new HashSet<Integer>();
    for (int n = 0; n < red.length; n++) {
        if (!terminados.contains(n) && baja(red, n, enMarcha, terminados)) return enMarcha;
    }
    return List.of(); // no hay ninguno
}

boolean baja(int[][] red, int nodo, List<Integer> enMarcha, Set<Integer> terminados) {
    enMarcha.add(nodo);
    for (int v : red[nodo]) {
        int donde = enMarcha.indexOf(v);
        if (donde >= 0) { // el ciclo: desde v hasta aquí
            enMarcha.subList(0, donde).clear();
            return true;
        }
        if (!terminados.contains(v) && baja(red, v, enMarcha, terminados)) return true;
    }
    enMarcha.removeLast();
    terminados.add(nodo);
    return false;
}
// @fin

void main() {
    int[][] g = {{2}, {2, 3}, {4}, {2}, {3, 5}, {}};
    IO.println(ciclo(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
