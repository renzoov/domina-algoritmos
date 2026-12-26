// @mostrar
class Nodo {
    Map<Character, Nodo> hijos = new HashMap<>();
    Nodo atras;
    List<String> acaban = new ArrayList<>();
}

Nodo sigue(Nodo raiz, Nodo n, char c) { // no sigue: al final más largo que sirva
    while (n != null && !n.hijos.containsKey(c)) n = n.atras;
    return n == null ? raiz : n.hijos.get(c);
}

List<String> buscar(String texto, String... palabras) {
    var raiz = new Nodo();
    for (var p : palabras) { // 1. un trie con todas
        var n = raiz;
        for (char c : p.toCharArray()) n = n.hijos.computeIfAbsent(c, k -> new Nodo());
        n.acaban.add(p);
    }
    var cola = new ArrayDeque<Nodo>(List.of(raiz)); // 2. los enlaces, por niveles
    while (!cola.isEmpty()) {
        var n = cola.poll();
        for (var e : n.hijos.entrySet()) {
            var h = e.getValue();
            h.atras = sigue(raiz, n.atras, e.getKey());
            h.acaban.addAll(h.atras.acaban); // también acaban las de su enlace
            cola.add(h);
        }
    }
    var sale = new ArrayList<String>();
    var n = raiz;
    for (int i = 0; i < texto.length(); i++) { // 3. una sola pasada por el texto
        n = sigue(raiz, n, texto.charAt(i));
        for (var p : n.acaban) sale.add(p + " en " + (i - p.length() + 1));
    }
    return sale;
}
// @fin

void main() {
    for (var s : buscar("celar", "el", "la", "cela", "lar")) IO.println(s);
}
