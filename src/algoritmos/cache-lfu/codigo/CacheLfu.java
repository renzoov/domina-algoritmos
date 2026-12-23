// @mostrar
class CacheLFU {
    int cabe, menos = 0; // menos: el menor número de usos
    Map<Integer, Integer> valor = new HashMap<>(), usos = new HashMap<>();
    Map<Integer, LinkedHashSet<Integer>> grupo = new HashMap<>(); // usos -> llaves, por antigüedad

    CacheLFU(int cabe) { this.cabe = cabe; }

    void mete(int llave, int u) {
        usos.put(llave, u);
        grupo.computeIfAbsent(u, _ -> new LinkedHashSet<>()).add(llave);
    }

    void usa(int llave) { // pasa al grupo siguiente
        int u = usos.get(llave);
        grupo.get(u).remove(llave);
        if (grupo.get(u).isEmpty() && menos == u) menos++;
        mete(llave, u + 1);
    }

    int lee(int llave) {
        if (!valor.containsKey(llave)) return -1;
        usa(llave);
        return valor.get(llave);
    }

    void guarda(int llave, int v) {
        if (valor.containsKey(llave)) usa(llave);
        else {
            if (valor.size() == cabe) {
                int viejo = grupo.get(menos).removeFirst(); // el más antiguo
                valor.remove(viejo);
                usos.remove(viejo);
            }
            mete(llave, 1);
            menos = 1;
        }
        valor.put(llave, v);
    }
}
// @fin

void main() {
    var c = new CacheLFU(2);
    c.guarda(1, 10);
    c.guarda(2, 20);
    IO.println(c.lee(1));
    c.guarda(3, 30);
    IO.println(c.lee(2));
    IO.println(c.lee(3));
    c.guarda(4, 40);
    IO.println(c.lee(1));
}
