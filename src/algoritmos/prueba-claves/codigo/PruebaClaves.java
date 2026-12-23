// @mostrar
List<String> claves(int n) {
    var halladas = new ArrayList<String>();
    probar(n, new StringBuilder(), halladas);
    return halladas;
}

void probar(int n, StringBuilder clave, List<String> halladas) {
    int k = clave.length();
    if (k == n) { // completa: se apunta
        halladas.add(clave.toString());
        return;
    }
    for (char cifra = '0'; cifra <= '1'; cifra++) {
        if (cifra == '1' && k > 0 && clave.charAt(k - 1) == '1') continue; // no se permite
        clave.append(cifra); // elegir
        probar(n, clave, halladas); // seguir
        clave.setLength(k); // deshacer
    }
}
// @fin

void main() {
    IO.println(String.join(" ", claves(3)));
}
