// @mostrar
class Tarjan {
    final int[][] red;
    final int[] entra, bajo, grupo;
    final Deque<Integer> pila = new ArrayDeque<>();
    int reloj = 0, k = 0;

    Tarjan(int[][] red) {
        this.red = red;
        entra = new int[red.length];
        bajo = new int[red.length];
        grupo = new int[red.length];
        Arrays.fill(grupo, -1);
        for (int x = 0; x < red.length; x++) if (entra[x] == 0) baja(x);
    }

    void baja(int x) {
        entra[x] = bajo[x] = ++reloj;
        pila.push(x);
        for (int v : red[x]) {
            if (entra[v] == 0) { // nuevo: se baja a él
                baja(v);
                bajo[x] = Math.min(bajo[x], bajo[v]);
            } else if (grupo[v] == -1) { // sigue en la pila: se puede volver a él
                bajo[x] = Math.min(bajo[x], entra[v]);
            }
        }
        if (bajo[x] == entra[x]) { // x es el principio de un grupo
            while (grupo[x] == -1) grupo[pila.pop()] = k;
            k++;
        }
    }
}

int[] grupos(int[][] red) { return new Tarjan(red).grupo; }
// @fin

void main() {
    int[][] g = {{1}, {2, 4}, {0, 3}, {4}, {5}, {3, 6}, {7}, {6}};
    IO.println(Arrays.stream(grupos(g)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
