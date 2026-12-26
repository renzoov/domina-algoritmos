// @mostrar
class Nodo {
    int valor;
    List<Nodo> vecinos = new ArrayList<>();
    Nodo(int valor) { this.valor = valor; }
    public String toString() { return valor + ":" + String.join(",", vecinos.stream().map(v -> "" + v.valor).toList()); }
}

Nodo clonar(Nodo inicio) {
    var copia = new HashMap<Nodo, Nodo>(); // original → su copia
    copia.put(inicio, new Nodo(inicio.valor));
    var pendientes = new ArrayDeque<>(List.of(inicio));
    while (!pendientes.isEmpty()) {
        var n = pendientes.pop();
        for (var v : n.vecinos) {
            if (!copia.containsKey(v)) { // primera vez que se ve
                copia.put(v, new Nodo(v.valor));
                pendientes.push(v);
            }
            copia.get(n).vecinos.add(copia.get(v)); // siempre se une con la copia
        }
    }
    return copia.get(inicio);
}
// @fin

void main() {
    var nodos = List.of(new Nodo(1), new Nodo(2), new Nodo(3), new Nodo(4));
    for (int i = 0; i < 4; i++)
        for (int v : i % 2 == 0 ? new int[]{1, 3} : new int[]{0, 2}) nodos.get(i).vecinos.add(nodos.get(v));
    var uno = clonar(nodos.get(0));
    for (var n : nodos) n.vecinos.clear();
    Nodo dos = uno.vecinos.get(0), cuatro = uno.vecinos.get(1);
    IO.println(uno + " " + dos + " " + dos.vecinos.get(1) + " " + cuatro);
}
