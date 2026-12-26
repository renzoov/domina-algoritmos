// @mostrar
String trozoCon(String t, String letras) {
    var debe = new HashMap<Character, Integer>(); // cuántas faltan; negativo: sobran
    for (char c : letras.toCharArray()) debe.merge(c, 1, Integer::sum);
    int faltan = letras.length(), izq = 0, desde = 0, largo = Integer.MAX_VALUE;
    for (int der = 0; der < t.length(); der++) {
        if (debe.merge(t.charAt(der), -1, Integer::sum) >= 0) faltan--; // esta hacía falta
        while (faltan == 0) { // están todas
            if (der - izq + 1 < largo) {
                desde = izq;
                largo = der - izq + 1;
            }
            if (debe.merge(t.charAt(izq), 1, Integer::sum) > 0) faltan++; // sale una, y vuelve a faltar
            izq++;
        }
    }
    return largo == Integer.MAX_VALUE ? "" : t.substring(desde, desde + largo);
}
// @fin

void main() {
    IO.println(trozoCon("xaybzcab", "abc"));
}
