// @mostrar
class Versiones {
    record Nodo(int valor, Nodo izq, Nodo der) {} // un record no se puede cambiar

    List<Nodo> raices = new ArrayList<>();
    int creados = 0;

    Versiones() { raices.add(null); } // la versión 0, vacía

    Nodo con(Nodo n, int x) { // un árbol nuevo que tiene x
        creados++;
        if (n == null) return new Nodo(x, null, null);
        if (x < n.valor) return new Nodo(n.valor, con(n.izq, x), n.der);
        return new Nodo(n.valor, n.izq, con(n.der, x));
    }

    void inserta(int x) { raices.add(con(raices.getLast(), x)); }

    boolean esta(int version, int x) {
        Nodo n = raices.get(version);
        while (n != null && n.valor != x) n = x < n.valor ? n.izq : n.der;
        return n != null;
    }
}
// @fin

void main() {
    var v = new Versiones();
    v.inserta(4);
    v.inserta(2);
    v.inserta(6);
    v.inserta(8);
    IO.println(v.esta(3, 8) ? "si" : "no");
    IO.println(v.esta(4, 8) ? "si" : "no");
    IO.println(v.creados);
}
