// @mostrar
String comprime(String t) {
    var sale = new StringBuilder();
    for (int i = 0, j = 0; i < t.length(); i = j) {
        while (j < t.length() && t.charAt(j) == t.charAt(i)) j++; // la racha sigue
        sale.append(j - i).append(t.charAt(i)); // cuántas y cuál
    }
    return sale.toString();
}

String descomprime(String c) {
    var sale = new StringBuilder();
    int veces = 0;
    for (char x : c.toCharArray()) {
        if (Character.isDigit(x)) veces = veces * 10 + (x - '0'); // puede tener varias cifras
        else {
            sale.repeat(x, veces);
            veces = 0;
        }
    }
    return sale.toString();
}
// @fin

void main() {
    var c = comprime(".....##....#");
    IO.println(c);
    IO.println(descomprime(c));
}
