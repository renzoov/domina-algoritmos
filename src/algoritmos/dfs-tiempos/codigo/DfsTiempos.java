// @mostrar
class Tiempos {
    final int[] entra, sale;
    int reloj = 0;

    Tiempos(int[][] red) {
        entra = new int[red.length];
        sale = new int[red.length];
        baja(red, 0);
    }

    void baja(int[][] red, int nodo) {
        entra[nodo] = ++reloj; // al llegar
        for (int v : red[nodo]) {
            if (entra[v] == 0) baja(red, v);
        }
        sale[nodo] = ++reloj; // al irse
    }

    boolean dentro(int a, int b) { // ¿b cuelga de a?
        return entra[a] < entra[b] && sale[b] < sale[a];
    }
}
// @fin

void main() {
    int[][] g = {{1, 2}, {3, 4}, {5}, {}, {}, {}};
    var t = new Tiempos(g);
    IO.println(t.dentro(1, 4) ? "si" : "no");
    IO.println(t.dentro(2, 4) ? "si" : "no");
    IO.println(t.dentro(0, 5) ? "si" : "no");
}
