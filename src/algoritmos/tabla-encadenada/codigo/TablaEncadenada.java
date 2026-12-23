// @mostrar
class Par {
    final int llave;
    String valor;

    Par(int llave, String valor) {
        this.llave = llave;
        this.valor = valor;
    }
}

class Tabla {
    private final List<List<Par>> listas = new ArrayList<>();

    Tabla(int casillas) {
        for (int i = 0; i < casillas; i++) listas.add(new ArrayList<>());
    }

    private List<Par> listaDe(int llave) {
        return listas.get(Math.floorMod(llave, listas.size()));
    }

    void poner(int llave, String valor) {
        for (Par par : listaDe(llave)) {
            if (par.llave == llave) {
                par.valor = valor; // ya estaba: cambia el valor
                return;
            }
        }
        listaDe(llave).add(new Par(llave, valor));
    }

    String buscar(int llave) {
        for (Par par : listaDe(llave)) {
            if (par.llave == llave) return par.valor;
        }
        return null;
    }

    void borrar(int llave) {
        listaDe(llave).removeIf(par -> par.llave == llave);
    }
}
// @fin

void main() {
    Tabla tabla = new Tabla(5);
    tabla.poner(12, "sol");
    tabla.poner(22, "mar");
    tabla.poner(7, "luz");
    IO.println(tabla.buscar(22));
    tabla.borrar(22);
    IO.println(tabla.buscar(7));
    tabla.poner(7, "pez");
    IO.println(tabla.buscar(7));
}
