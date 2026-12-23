// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

Nodo rotarDerecha(Nodo n) {
    Nodo sube = n.izq;
    if (sube == null) return n;
    n.izq = sube.der; // el del medio cambia de padre
    sube.der = n;
    return sube; // la nueva raíz
}

Nodo rotarIzquierda(Nodo n) {
    Nodo sube = n.der;
    if (sube == null) return n;
    n.der = sube.izq;
    sube.izq = n;
    return sube;
}

List<Integer> preorden(Nodo n) {
    var sale = new ArrayList<Integer>();
    if (n != null) {
        sale.add(n.valor);
        sale.addAll(preorden(n.izq));
        sale.addAll(preorden(n.der));
    }
    return sale;
}
// @fin

void main() {
    Nodo raiz = new Nodo(6, new Nodo(4, new Nodo(2), new Nodo(5)), new Nodo(7));
    IO.println(preorden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    raiz = rotarDerecha(raiz);
    IO.println(preorden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    raiz = rotarIzquierda(raiz);
    IO.println(preorden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
