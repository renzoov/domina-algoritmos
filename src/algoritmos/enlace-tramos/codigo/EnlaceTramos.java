// @mostrar
class Nodo {
    int valor;
    Nodo sig;
    Nodo(int valor, Nodo sig) { this.valor = valor; this.sig = sig; }
}

Nodo porTramos(Nodo inicio, int k) {
    Nodo centinela = new Nodo(0, inicio), antes = centinela;
    while (true) {
        Nodo fin = antes;
        for (int i = 0; i < k; i++) { // ¿quedan k nodos?
            fin = fin.sig;
            if (fin == null) return centinela.sig; // no: el resto se queda igual
        }
        Nodo primero = antes.sig, previo = fin.sig, nodo = primero;
        for (int i = 0; i < k; i++) { // el primero acabará señalando al resto
            Nodo proximo = nodo.sig;
            nodo.sig = previo;
            previo = nodo;
            nodo = proximo;
        }
        antes.sig = previo; // se engancha el tramo girado
        antes = primero; // que ahora es el último
    }
}
// @fin

void main() {
    Nodo lista = null;
    for (int x = 8; x > 0; x--) lista = new Nodo(x, lista);
    var sale = new ArrayList<String>();
    for (var n = porTramos(lista, 3); n != null; n = n.sig) sale.add("" + n.valor);
    IO.println(String.join(" ", sale));
}
