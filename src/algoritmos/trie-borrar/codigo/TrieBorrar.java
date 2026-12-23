// @mostrar
class Nodo {
    Map<Character, Nodo> hijos = new HashMap<>();
    boolean fin = false;
}

class Trie {
    Nodo raiz = new Nodo();

    Trie(String[] palabras) {
        for (String palabra : palabras) {
            Nodo n = raiz;
            for (char letra : palabra.toCharArray()) {
                n = n.hijos.computeIfAbsent(letra, _ -> new Nodo());
            }
            n.fin = true;
        }
    }

    void borrar(String palabra) {
        quita(raiz, palabra, 0);
    }

    boolean quita(Nodo n, String palabra, int i) { // ¿ya no hace falta este nodo?
        if (i == palabra.length()) n.fin = false;
        else {
            Nodo h = n.hijos.get(palabra.charAt(i));
            if (h == null) return false; // la palabra no estaba
            if (quita(h, palabra, i + 1)) n.hijos.remove(palabra.charAt(i));
        }
        return !n.fin && n.hijos.isEmpty();
    }

    int nodos() { // sin contar la raíz
        return cuenta(raiz);
    }

    int cuenta(Nodo n) {
        int c = 0;
        for (Nodo h : n.hijos.values()) c += 1 + cuenta(h);
        return c;
    }
}
// @fin

void main() {
    var t = new Trie(new String[]{"sol", "sola"});
    IO.println(t.nodos());
    t.borrar("sola");
    IO.println(t.nodos());
    t.borrar("sol");
    IO.println(t.nodos());
}
