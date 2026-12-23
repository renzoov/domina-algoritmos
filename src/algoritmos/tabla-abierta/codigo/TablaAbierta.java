// @mostrar
class Conjunto {
    static final int LIBRE = -1, BORRADA = -2; // las llaves son 0 o más
    private final int[] datos;

    Conjunto(int casillas) {
        datos = new int[casillas];
        Arrays.fill(datos, LIBRE);
    }

    int buscar(int llave) {
        for (int i = 0; i < datos.length; i++) {
            int c = (llave + i) % datos.length;
            if (datos[c] == llave) return c;
            if (datos[c] == LIBRE) return -1; // aquí se corta el camino
        }
        return -1;
    }

    boolean meter(int llave) {
        if (buscar(llave) >= 0) return true;
        for (int i = 0; i < datos.length; i++) {
            int c = (llave + i) % datos.length;
            if (datos[c] < 0) { // libre o borrada
                datos[c] = llave;
                return true;
            }
        }
        return false; // está llena
    }

    void borrar(int llave) {
        int c = buscar(llave);
        if (c >= 0) datos[c] = BORRADA;
    }
}
// @fin

void main() {
    Conjunto tabla = new Conjunto(7);
    for (int n : new int[] {10, 17, 4}) tabla.meter(n);
    tabla.borrar(17);
    IO.println(tabla.buscar(4) >= 0 ? "si" : "no");
    IO.println(tabla.buscar(17) >= 0 ? "si" : "no");
}
