// @mostrar
class Nodo {
    int valor;
    Nodo sig;
    Nodo(int valor, Nodo sig) { this.valor = valor; this.sig = sig; }
}

Nodo mezclar(Nodo a, Nodo b) {
    Nodo centinela = new Nodo(0, null), ultimo = centinela;
    while (a != null && b != null) {
        if (b.valor < a.valor) { // el menor de los dos, siempre en a
            Nodo t = a;
            a = b;
            b = t;
        }
        ultimo.sig = a; // se engancha
        ultimo = a;
        a = a.sig;
    }
    ultimo.sig = a != null ? a : b; // lo que quede, entero
    return centinela.sig;
}
// @fin

void main() {
    var sale = new ArrayList<String>();
    var a = new Nodo(1, new Nodo(4, new Nodo(6, null)));
    var b = new Nodo(2, new Nodo(3, new Nodo(7, null)));
    for (var n = mezclar(a, b); n != null; n = n.sig) sale.add("" + n.valor);
    IO.println(String.join(" ", sale));
}
