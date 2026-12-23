// @mostrar
class Puentes {
    final int[][] red;
    final int[] entra, bajo;
    final List<String> encontrados = new ArrayList<>();
    int reloj = 0;

    Puentes(int[][] red) {
        this.red = red;
        entra = new int[red.length];
        bajo = new int[red.length];
        for (int x = 0; x < red.length; x++) if (entra[x] == 0) baja(x, -1);
    }

    void baja(int x, int padre) {
        entra[x] = bajo[x] = ++reloj;
        for (int v : red[x]) {
            if (v == padre) continue; // la arista por la que se llegó
            if (entra[v] != 0) {
                bajo[x] = Math.min(bajo[x], entra[v]); // otro camino hacia arriba
                continue;
            }
            baja(v, x);
            bajo[x] = Math.min(bajo[x], bajo[v]);
            if (bajo[v] > entra[x]) encontrados.add(x + "-" + v); // no se sube ni hasta x
        }
    }
}

List<String> puentes(int[][] red) { return new Puentes(red).encontrados; }
// @fin

void main() {
    int[][] g = {{1, 2}, {0, 2, 3}, {0, 1}, {1, 4, 5}, {3, 5}, {3, 4, 6}, {5}};
    IO.println(String.join(" ", puentes(g)));
}
