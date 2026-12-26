// @mostrar
class Nodo {
    int valor;
    Nodo sig;
    Nodo(int valor, Nodo sig) { this.valor = valor; this.sig = sig; }
}

Nodo entrada(Nodo inicio) {
    Nodo lento = inicio, rapido = inicio;
    while (rapido != null && rapido.sig != null) {
        lento = lento.sig;
        rapido = rapido.sig.sig;
        if (lento == rapido) { // hay ciclo
            Nodo otro = inicio;
            while (otro != lento) { // los dos, de uno en uno
                otro = otro.sig;
                lento = lento.sig;
            }
            return otro;
        }
    }
    return null;
}
// @fin

void main() {
    var ultimo = new Nodo(6, null);
    var tres = new Nodo(3, new Nodo(4, new Nodo(5, ultimo)));
    ultimo.sig = tres;
    IO.println(entrada(new Nodo(1, new Nodo(2, tres))).valor);
}
