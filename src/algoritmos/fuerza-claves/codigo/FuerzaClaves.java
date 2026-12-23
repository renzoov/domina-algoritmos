// @mostrar
List<String> claves(String[] letras, int largo) {
    var todas = new ArrayList<String>();
    for (int n = 0; n < Math.pow(letras.length, largo); n++) { // una opción por número
        String clave = "";
        for (int i = 0, resto = n; i < largo; i++) {
            clave = letras[resto % letras.length] + clave; // la última cifra
            resto /= letras.length; // y se quita
        }
        todas.add(clave);
    }
    return todas;
}
// @fin

void main() {
    var xs = new String[]{"a", "b", "c"};
    IO.println(String.join(" ", claves(xs, 2)));
}
