// @mostrar
class Conjuntos {
    int[] padre, tam; // tam: tamaño del grupo de cada raíz
    int cuantos; // grupos que quedan

    Conjuntos(int n) {
        padre = new int[n];
        tam = new int[n];
        cuantos = n;
        for (int i = 0; i < n; i++) {
            padre[i] = i;
            tam[i] = 1;
        }
    }

    int raiz(int x) {
        while (padre[x] != x) {
            padre[x] = padre[padre[x]]; // colgar del abuelo
            x = padre[x];
        }
        return x;
    }

    boolean une(int a, int b) { // ¿ha unido algo?
        a = raiz(a);
        b = raiz(b);
        if (a == b) return false;
        if (tam[a] < tam[b]) {
            int t = a;
            a = b;
            b = t;
        }
        padre[b] = a; // el pequeño cuelga del grande
        tam[a] += tam[b];
        cuantos--;
        return true;
    }

    int tamano(int x) { return tam[raiz(x)]; }
}
// @fin

void main() {
    var c = new Conjuntos(6);
    IO.println(c.une(0, 1) ? "si" : "no");
    IO.println(c.une(1, 2) ? "si" : "no");
    IO.println(c.une(0, 2) ? "si" : "no");
    IO.println(c.tamano(2));
    IO.println(c.cuantos);
}
