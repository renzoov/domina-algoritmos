// @mostrar
int buscar(String texto, String patron) {
    int n = texto.length(), m = patron.length();
    var salto = new HashMap<Character, Integer>(); // cuánto avanzar según la última letra de la ventana
    for (int i = 0; i < m - 1; i++) salto.put(patron.charAt(i), m - 1 - i); // si se repite, vale la de más a la derecha
    for (int i = 0; i + m <= n;) {
        int j = m - 1;
        while (j >= 0 && texto.charAt(i + j) == patron.charAt(j)) j--; // de derecha a izquierda
        if (j < 0) return i;
        i += salto.getOrDefault(texto.charAt(i + m - 1), m); // si no está en el patrón, se salta entero
    }
    return -1;
}
// @fin

void main() {
    IO.println(buscar("UN GATO Y UN PERRO", "PERRO"));
}
