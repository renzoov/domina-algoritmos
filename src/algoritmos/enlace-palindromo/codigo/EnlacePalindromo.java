// @mostrar
class Nodo {
    int valor;
    Nodo sig;
    Nodo(int valor, Nodo sig) { this.valor = valor; this.sig = sig; }
}

boolean esPalindromo(Nodo inicio) {
    Nodo lento = inicio, rapido = inicio, previo = null;
    while (rapido != null && rapido.sig != null) { // 1. el nodo del medio
        lento = lento.sig;
        rapido = rapido.sig.sig;
    }
    while (lento != null) { // 2. la segunda mitad, al revés
        Nodo proximo = lento.sig;
        lento.sig = previo;
        previo = lento;
        lento = proximo;
    }
    for (; previo != null; previo = previo.sig, inicio = inicio.sig) { // 3. se comparan las dos mitades
        if (previo.valor != inicio.valor) return false;
    }
    return true;
}
// @fin

void main() {
    var a = new Nodo(1, new Nodo(2, new Nodo(3, new Nodo(2, new Nodo(1, null)))));
    var b = new Nodo(1, new Nodo(2, new Nodo(3, null)));
    IO.println((esPalindromo(a) ? "si" : "no") + " " + (esPalindromo(b) ? "si" : "no"));
}
