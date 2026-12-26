// @mostrar
static final Map<Character, String> CODIGO = Map.of('a', "0", 'n', "10", 'b', "11");

class Nodo {
    Character letra; // solo en las hojas
    Nodo[] ramas = new Nodo[2];
}

String escribe(String texto) {
    var sale = new StringBuilder(); // sin separadores
    for (char c : texto.toCharArray()) sale.append(CODIGO.get(c));
    return sale.toString();
}

String lee(String bits) {
    var raiz = new Nodo(); // el árbol sale de los códigos
    CODIGO.forEach((letra, codigo) -> {
        var n = raiz;
        for (char b : codigo.toCharArray()) {
            if (n.ramas[b - '0'] == null) n.ramas[b - '0'] = new Nodo();
            n = n.ramas[b - '0'];
        }
        n.letra = letra;
    });
    var sale = new StringBuilder();
    var n = raiz;
    for (char b : bits.toCharArray()) {
        n = n.ramas[b - '0']; // se baja una rama por bit
        if (n.letra != null) { // hoja: una letra, y vuelta a la raíz
            sale.append(n.letra);
            n = raiz;
        }
    }
    return sale.toString();
}
// @fin

void main() {
    var bits = escribe("banana");
    IO.println(bits);
    IO.println(lee(bits));
}
