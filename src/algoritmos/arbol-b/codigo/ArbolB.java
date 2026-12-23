// @mostrar
class ArbolB {
    class Nodo {
        List<Integer> claves;
        List<Nodo> hijos; // vacía si es una hoja
        Nodo(List<Integer> claves, List<Nodo> hijos) {
            this.claves = new ArrayList<>(claves);
            this.hijos = new ArrayList<>(hijos);
        }
    }

    record Sube(int clave, Nodo der) {}

    int maximo;
    Nodo raiz = new Nodo(List.of(), List.of());

    ArbolB(int maximo) { this.maximo = maximo; }

    void insertarTodos(int[] xs) {
        for (int x : xs) {
            Sube s = mete(raiz, x);
            if (s != null) raiz = new Nodo(List.of(s.clave), List.of(raiz, s.der)); // un nivel más
        }
    }

    Sube mete(Nodo n, int x) {
        int i = Collections.binarySearch(n.claves, x);
        if (i >= 0) return null; // ya estaba
        i = -i - 1; // dónde debería estar
        if (n.hijos.isEmpty()) n.claves.add(i, x);
        else {
            Sube s = mete(n.hijos.get(i), x);
            if (s != null) { // un hijo se ha dividido
                n.claves.add(i, s.clave);
                n.hijos.add(i + 1, s.der);
            }
        }
        int t = n.claves.size(), m = t / 2;
        if (t <= maximo) return null;
        // dividir: sube la del medio
        var der = new Nodo(n.claves.subList(m + 1, t),
            n.hijos.isEmpty() ? List.of() : n.hijos.subList(m + 1, t + 1));
        var sube = new Sube(n.claves.get(m), der);
        n.claves.subList(m, t).clear();
        if (!n.hijos.isEmpty()) n.hijos.subList(m + 1, t + 1).clear();
        return sube;
    }

    boolean esta(int x) {
        Nodo n = raiz;
        while (true) {
            int i = Collections.binarySearch(n.claves, x);
            if (i >= 0) return true;
            if (n.hijos.isEmpty()) return false;
            n = n.hijos.get(-i - 1);
        }
    }

    int niveles() {
        int c = 1;
        for (Nodo n = raiz; !n.hijos.isEmpty(); n = n.hijos.getFirst()) c++;
        return c;
    }
}
// @fin

void main() {
    var a = new ArbolB(3);
    a.insertarTodos(new int[]{1, 2, 3, 4, 5, 6, 7, 8, 9, 10});
    IO.println(a.niveles());
    IO.println(a.esta(7) ? "si" : "no");
    IO.println(a.esta(11) ? "si" : "no");
}
