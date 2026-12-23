// @mostrar
class Conjuntos {
    int[] padre, rango; // rango: altura del árbol de cada raíz

    Conjuntos(int n) {
        padre = new int[n];
        rango = new int[n];
        for (int i = 0; i < n; i++) padre[i] = i;
    }

    int raiz(int x) {
        while (padre[x] != x) x = padre[x];
        return x;
    }

    void une(int a, int b) {
        a = raiz(a);
        b = raiz(b);
        if (a == b) return;
        if (rango[a] < rango[b]) { // que «a» sea la más alta
            int t = a;
            a = b;
            b = t;
        }
        padre[b] = a; // la baja cuelga de la alta
        if (rango[a] == rango[b]) rango[a]++; // solo crece si empatan
    }

    int ramas(int x) {
        int c = 0;
        for (; padre[x] != x; x = padre[x]) c++;
        return c;
    }
}
// @fin

void main() {
    var c = new Conjuntos(5);
    c.une(0, 1);
    c.une(0, 2);
    c.une(0, 3);
    c.une(0, 4);
    IO.println(c.ramas(4));
    IO.println(c.ramas(0));
}
