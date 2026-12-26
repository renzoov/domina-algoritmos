// @mostrar
class Nodo {
    int valor;
    Nodo sig, atajo;
    Nodo(int valor) { this.valor = valor; }
}

Nodo copiar(Nodo inicio) {
    var copia = new HashMap<Nodo, Nodo>(); // original → su copia; get(null) da null
    for (var n = inicio; n != null; n = n.sig) copia.put(n, new Nodo(n.valor)); // 1. los nodos, sin flechas
    for (var n = inicio; n != null; n = n.sig) { // 2. las flechas, traducidas
        copia.get(n).sig = copia.get(n.sig);
        copia.get(n).atajo = copia.get(n.atajo);
    }
    return copia.get(inicio);
}
// @fin

void main() {
    Nodo a = new Nodo(7), b = new Nodo(3), c = new Nodo(9);
    a.sig = b; b.sig = c;
    a.atajo = c; b.atajo = b; c.atajo = a;
    var nueva = copiar(a);
    a.valor = b.valor = c.valor = 0;
    var sale = new ArrayList<String>();
    for (var n = nueva; n != null; n = n.sig) sale.add(n.valor + "-" + n.atajo.valor);
    IO.println(String.join(" ", sale));
}
