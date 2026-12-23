// @mostrar
class Conjuntos {
    int[] padre;

    Conjuntos(int n) {
        padre = new int[n];
        for (int i = 0; i < n; i++) padre[i] = i; // cada uno, solo en su grupo
    }

    int raiz(int x) {
        while (padre[x] != x) x = padre[x]; // la raíz es su propio padre
        return x;
    }

    void une(int a, int b) { padre[raiz(a)] = raiz(b); }

    boolean juntos(int a, int b) { return raiz(a) == raiz(b); }
}
// @fin

void main() {
    var c = new Conjuntos(6);
    c.une(0, 1);
    c.une(2, 3);
    c.une(1, 3);
    IO.println(c.juntos(0, 2) ? "si" : "no");
    IO.println(c.juntos(0, 5) ? "si" : "no");
}
