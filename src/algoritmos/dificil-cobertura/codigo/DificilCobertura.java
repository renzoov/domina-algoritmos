// @mostrar
Set<Integer> camaras(int[][] calles) {
    var puestas = new TreeSet<Integer>();
    for (int[] c : calles) {
        if (!puestas.contains(c[0]) && !puestas.contains(c[1])) { // calle sin vigilar
            puestas.add(c[0]); // en las dos puntas
            puestas.add(c[1]);
        }
    }
    return puestas;
}
// @fin

void main() {
    var r = camaras(new int[][]{{0, 1}, {0, 2}, {0, 3}, {3, 4}, {3, 5}, {5, 6}});
    IO.println(String.join(" ", r.stream().map(String::valueOf).toList()));
}
