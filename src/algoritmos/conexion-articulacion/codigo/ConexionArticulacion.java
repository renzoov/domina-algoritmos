// @mostrar
class Puntos {
    final int[][] red;
    final int[] entra, bajo;
    final TreeSet<Integer> criticos = new TreeSet<>();
    int reloj = 0;

    Puntos(int[][] red) {
        this.red = red;
        entra = new int[red.length];
        bajo = new int[red.length];
        for (int x = 0; x < red.length; x++) if (entra[x] == 0) baja(x, -1);
    }

    void baja(int x, int padre) {
        entra[x] = bajo[x] = ++reloj;
        int hijos = 0;
        for (int v : red[x]) {
            if (entra[v] != 0) {
                bajo[x] = Math.min(bajo[x], entra[v]);
                continue;
            }
            hijos++;
            baja(v, x);
            bajo[x] = Math.min(bajo[x], bajo[v]);
            if (padre != -1 && bajo[v] >= entra[x]) criticos.add(x); // v no puede saltarse a x
        }
        if (padre == -1 && hijos > 1) criticos.add(x); // la raíz une varias ramas
    }
}

Set<Integer> puntos(int[][] red) { return new Puntos(red).criticos; }
// @fin

void main() {
    int[][] g = {{1, 2}, {0, 2, 3}, {0, 1}, {1, 4, 5}, {3, 5}, {3, 4, 6}, {5}};
    IO.println(puntos(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
