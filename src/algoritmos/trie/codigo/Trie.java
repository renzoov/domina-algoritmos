// @mostrar
class Nodo {
    Map<Character, Nodo> hijos = new HashMap<>(); // letra -> nodo
    boolean fin = false; // ¿termina aquí una palabra?
}

class Trie {
    Nodo raiz = new Nodo();

    void insertar(String palabra) {
        Nodo n = raiz;
        for (char letra : palabra.toCharArray()) {
            n = n.hijos.computeIfAbsent(letra, _ -> new Nodo());
        }
        n.fin = true;
    }

    boolean esta(String palabra) {
        Nodo n = raiz;
        for (char letra : palabra.toCharArray()) {
            n = n.hijos.get(letra);
            if (n == null) return false; // no sigue ningún camino
        }
        return n.fin; // ¿palabra o solo prefijo?
    }
}
// @fin

void main() {
    var t = new Trie();
    t.insertar("casa");
    t.insertar("caso");
    t.insertar("sol");
    IO.println(t.esta("caso") ? "si" : "no");
    IO.println(t.esta("cas") ? "si" : "no");
    IO.println(t.esta("sola") ? "si" : "no");
}
