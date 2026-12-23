// @mostrar
class CacheLRU {
    static class Nodo {
        int llave, valor;
        Nodo ant = this, sig = this;
        Nodo(int llave, int valor) {
            this.llave = llave;
            this.valor = valor;
        }
    }

    int cabe;
    Map<Integer, Nodo> nodos = new HashMap<>(); // llave -> nodo
    Nodo centro = new Nodo(0, 0); // centinela: después, lo más reciente

    CacheLRU(int cabe) { this.cabe = cabe; }

    void quita(Nodo n) {
        n.ant.sig = n.sig;
        n.sig.ant = n.ant;
    }

    void alFrente(Nodo n) {
        n.ant = centro;
        n.sig = centro.sig;
        n.sig.ant = n;
        centro.sig = n;
    }

    int lee(int llave) {
        Nodo n = nodos.get(llave);
        if (n == null) return -1;
        quita(n); // leer también es usar
        alFrente(n);
        return n.valor;
    }

    void guarda(int llave, int valor) {
        Nodo n = nodos.get(llave);
        if (n != null) {
            quita(n);
            n.valor = valor;
        } else {
            if (nodos.size() == cabe) {
                Nodo viejo = centro.ant; // el último de la fila
                quita(viejo);
                nodos.remove(viejo.llave);
            }
            n = new Nodo(llave, valor);
            nodos.put(llave, n);
        }
        alFrente(n);
    }
}
// @fin

void main() {
    var c = new CacheLRU(2);
    c.guarda(1, 10);
    c.guarda(2, 20);
    IO.println(c.lee(1));
    c.guarda(3, 30);
    IO.println(c.lee(2));
    IO.println(c.lee(3));
}
