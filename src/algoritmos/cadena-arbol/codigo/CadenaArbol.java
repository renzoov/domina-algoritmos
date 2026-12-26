// @mostrar
class Nodo {
    Map<Character, Nodo> hijos = new HashMap<>();
    int veces; // cuántos sufijos pasan por aquí
}

int distintos = 0;

Nodo trieDeSufijos(String t) {
    var raiz = new Nodo();
    for (int i = 0; i < t.length(); i++) { // cada sufijo, como una palabra
        var n = raiz;
        for (char c : t.substring(i).toCharArray()) {
            if (!n.hijos.containsKey(c)) {
                n.hijos.put(c, new Nodo());
                distintos++; // un trozo que no había salido
            }
            n = n.hijos.get(c);
            n.veces++;
        }
    }
    return raiz;
}

int cuantasVeces(Nodo raiz, String patron) {
    var n = raiz;
    for (char c : patron.toCharArray()) {
        n = n.hijos.get(c);
        if (n == null) return 0;
    }
    return n.veces;
}
// @fin

void main() {
    var raiz = trieDeSufijos("banana");
    IO.println(cuantasVeces(raiz, "ana"));
    IO.println(cuantasVeces(raiz, "nab"));
    IO.println(distintos);
}
