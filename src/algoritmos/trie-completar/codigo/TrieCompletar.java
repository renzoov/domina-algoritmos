// @mostrar
class Nodo {
    Map<Character, Nodo> hijos = new TreeMap<>(); // en orden alfabético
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

    List<String> completar(String prefijo, int limite) {
        var sale = new ArrayList<String>();
        Nodo n = raiz;
        for (char letra : prefijo.toCharArray()) { // 1. bajar hasta el prefijo
            n = n.hijos.get(letra);
            if (n == null) return sale;
        }
        recorre(n, prefijo, limite, sale); // 2. recorrer lo que cuelga
        return sale;
    }

    void recorre(Nodo n, String palabra, int limite, List<String> sale) {
        if (sale.size() == limite) return;
        if (n.fin) sale.add(palabra);
        n.hijos.forEach((letra, h) -> recorre(h, palabra + letra, limite, sale));
    }
}
// @fin

void main() {
    var t = new Trie(new String[]{"sol", "caso", "cama", "casa"});
    IO.println(String.join(" ", t.completar("ca", 2)));
}
