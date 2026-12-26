// @mostrar
static final long BASE = 256, M = 1_000_003; // M: un primo

int buscar(String texto, String patron) {
    int n = texto.length(), m = patron.length();
    if (m > n) return -1;
    long huella = 0, ventana = 0, alta = 1; // alta: lo que vale la primera letra
    for (int i = 1; i < m; i++) alta = alta * BASE % M;
    for (int i = 0; i < m; i++) {
        huella = (huella * BASE + patron.charAt(i)) % M;
        ventana = (ventana * BASE + texto.charAt(i)) % M;
    }
    for (int i = 0; i + m <= n; i++) {
        if (ventana == huella && texto.startsWith(patron, i)) return i; // misma huella: se comprueba
        if (i + m == n) break;
        long queda = (ventana + M - texto.charAt(i) * alta % M) % M; // sale una letra…
        ventana = (queda * BASE + texto.charAt(i + m)) % M; // …y entra otra
    }
    return -1;
}
// @fin

void main() {
    IO.println(buscar("3141592653", "265"));
}
