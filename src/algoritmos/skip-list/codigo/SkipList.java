// @mostrar
class SkipList {
    static final int NIVELES = 16;

    static class Nodo {
        int valor;
        Nodo[] sig; // el siguiente en cada nivel
        Nodo(int valor, int alto) {
            this.valor = valor;
            sig = new Nodo[alto];
        }
    }

    Nodo cabeza = new Nodo(0, NIVELES);

    Nodo[] anteriores(int x) { // el último menor que x, por nivel
        var ant = new Nodo[NIVELES];
        Nodo n = cabeza;
        for (int k = NIVELES - 1; k >= 0; k--) {
            while (n.sig[k] != null && n.sig[k].valor < x) n = n.sig[k];
            ant[k] = n; // y se baja un nivel
        }
        return ant;
    }

    void insertar(int x) {
        Nodo[] ant = anteriores(x);
        int alto = 1;
        while (alto < NIVELES && Math.random() < 0.5) alto++; // una moneda
        var nuevo = new Nodo(x, alto);
        for (int k = 0; k < alto; k++) {
            nuevo.sig[k] = ant[k].sig[k];
            ant[k].sig[k] = nuevo;
        }
    }

    boolean esta(int x) {
        Nodo n = anteriores(x)[0].sig[0];
        return n != null && n.valor == x;
    }

    List<Integer> valores() { // el nivel 0 los tiene todos
        var r = new ArrayList<Integer>();
        for (Nodo n = cabeza.sig[0]; n != null; n = n.sig[0]) r.add(n.valor);
        return r;
    }
}
// @fin

void main() {
    var s = new SkipList();
    s.insertar(19);
    s.insertar(3);
    s.insertar(26);
    s.insertar(7);
    s.insertar(12);
    IO.println(s.esta(19) ? "si" : "no");
    IO.println(s.esta(20) ? "si" : "no");
    IO.println(s.valores().stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
