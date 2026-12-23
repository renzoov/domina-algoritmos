// @mostrar
class Nodo {
    int valor;
    Nodo sig;
    Nodo(int valor, Nodo sig) { this.valor = valor; this.sig = sig; }
}

Nodo ordenar(Nodo cabeza) {
    if (cabeza == null || cabeza.sig == null) return cabeza;
    Nodo lento = cabeza, rapido = cabeza.sig;
    while (rapido != null && rapido.sig != null) {
        lento = lento.sig;
        rapido = rapido.sig.sig;
    }
    Nodo b = lento.sig;
    lento.sig = null; // se corta en dos
    return mezclar(ordenar(cabeza), ordenar(b));
}

Nodo mezclar(Nodo a, Nodo b) {
    Nodo centinela = new Nodo(0, null), fin = centinela;
    while (a != null && b != null) {
        if (a.valor <= b.valor) { fin.sig = a; a = a.sig; }
        else { fin.sig = b; b = b.sig; }
        fin = fin.sig;
    }
    fin.sig = a != null ? a : b; // el resto se engancha entero
    return centinela.sig;
}
// @fin

void main() {
    Nodo lista = null;
    for (int x : new int[] {2, 3, 1, 4}) lista = new Nodo(x, lista);
    var sale = new ArrayList<String>();
    for (Nodo n = ordenar(lista); n != null; n = n.sig) sale.add("" + n.valor);
    IO.println(String.join(" ", sale));
}
