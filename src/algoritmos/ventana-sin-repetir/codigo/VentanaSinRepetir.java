// @mostrar
String sinRepetir(String t) {
    var ultima = new HashMap<Character, Integer>(); // dónde salió cada letra por última vez
    int izq = 0, desde = 0, largo = 0;
    for (int der = 0; der < t.length(); der++) {
        int antes = ultima.getOrDefault(t.charAt(der), -1);
        if (antes >= izq) izq = antes + 1; // ya está dentro: de un salto, justo detrás
        ultima.put(t.charAt(der), der);
        if (der - izq + 1 > largo) {
            desde = izq;
            largo = der - izq + 1;
        }
    }
    return t.substring(desde, desde + largo);
}
// @fin

void main() {
    IO.println(sinRepetir("casablanca"));
}
