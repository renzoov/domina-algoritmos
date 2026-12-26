// @mostrar
int tramo(int[] p, int[] q) { return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]); } // calles en cuadrícula

int largo(List<int[]> ruta) {
    int s = tramo(ruta.getLast(), ruta.getFirst()); // ida y vuelta
    for (int i = 1; i < ruta.size(); i++) s += tramo(ruta.get(i - 1), ruta.get(i));
    return s;
}

List<int[]> aLaMasCercana(List<int[]> paradas) {
    var quedan = new ArrayList<>(paradas);
    var ruta = new ArrayList<>(List.of(quedan.removeFirst()));
    while (!quedan.isEmpty()) {
        var p = Collections.min(quedan, Comparator.comparingInt(q -> tramo(ruta.getLast(), q)));
        quedan.remove(p);
        ruta.add(p);
    }
    return ruta;
}

List<int[]> mejora(List<int[]> ruta) {
    boolean sigue = true;
    while (sigue) { // hasta que ningún cambio ayude
        sigue = false;
        for (int i = 1; i < ruta.size() - 1; i++) {
            for (int j = i + 1; j < ruta.size(); j++) {
                var otra = new ArrayList<>(ruta);
                Collections.reverse(otra.subList(i, j + 1)); // un trozo, al revés
                if (largo(otra) < largo(ruta)) {
                    ruta = otra;
                    sigue = true;
                }
            }
        }
    }
    return ruta;
}
// @fin

void main() {
    var ruta = aLaMasCercana(List.of(new int[][]{{4, 4}, {9, 3}, {5, 1}, {0, 2}, {3, 1}, {6, 2}, {6, 1}, {5, 0}}));
    IO.println(largo(ruta) + " " + largo(mejora(ruta)));
}
