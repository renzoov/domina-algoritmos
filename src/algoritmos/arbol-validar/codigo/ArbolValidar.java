// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

boolean soloHijos(Nodo n) { // ¡mal!: solo mira a los hijos
    if (n == null) return true;
    if (n.izq != null && n.izq.valor >= n.valor) return false;
    if (n.der != null && n.der.valor <= n.valor) return false;
    return soloHijos(n.izq) && soloHijos(n.der);
}

boolean valido(Nodo n) {
    return entre(n, Long.MIN_VALUE, Long.MAX_VALUE);
}

boolean entre(Nodo n, long menor, long mayor) {
    if (n == null) return true;
    if (n.valor <= menor || n.valor >= mayor) return false;
    return entre(n.izq, menor, n.valor) && entre(n.der, n.valor, mayor);
}
// @fin

void main() {
    Nodo raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(9)), new Nodo(10, null, new Nodo(14)));
    IO.println(soloHijos(raiz) ? "si" : "no");
    IO.println(valido(raiz) ? "si" : "no");
}
