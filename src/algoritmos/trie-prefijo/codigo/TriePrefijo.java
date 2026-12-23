// @mostrar
class Nodo {
    Map<Character, Nodo> hijos = new HashMap<>();
    int pasan = 0; // cuántas palabras pasan por aquí
}

class Trie {
    Nodo raiz = new Nodo();

    void insertar(String palabra) {
        Nodo n = raiz;
        n.pasan++;
        for (char letra : palabra.toCharArray()) {
            n = n.hijos.computeIfAbsent(letra, _ -> new Nodo());
            n.pasan++;
        }
    }

    int cuantas(String prefijo) {
        Nodo n = raiz;
        for (char letra : prefijo.toCharArray()) {
            n = n.hijos.get(letra);
            if (n == null) return 0;
        }
        return n.pasan; // no hace falta mirar más abajo
    }
}
// @fin

void main() {
    var t = new Trie();
    t.insertar("casa");
    t.insertar("caso");
    t.insertar("cama");
    t.insertar("sol");
    IO.println(t.cuantas("ca"));
    IO.println(t.cuantas("cas"));
    IO.println(t.cuantas("mi"));
}
