// @mostrar
class Nodo {
    int valor;
    boolean roja = true; // los nuevos entran en rojo
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
}

boolean esRoja(Nodo n) {
    return n != null && n.roja; // el vacío cuenta como negro
}

Nodo rotarIzquierda(Nodo n) {
    Nodo sube = n.der;
    n.der = sube.izq;
    sube.izq = n;
    sube.roja = n.roja; // hereda el color
    n.roja = true;
    return sube;
}

Nodo rotarDerecha(Nodo n) {
    Nodo sube = n.izq;
    n.izq = sube.der;
    sube.der = n;
    sube.roja = n.roja;
    n.roja = true;
    return sube;
}

Nodo mete(Nodo n, int x) {
    if (n == null) return new Nodo(x);
    if (x < n.valor) n.izq = mete(n.izq, x);
    else if (x > n.valor) n.der = mete(n.der, x);
    if (esRoja(n.der) && !esRoja(n.izq)) n = rotarIzquierda(n); // rojo a la derecha
    if (esRoja(n.izq) && esRoja(n.izq.izq)) n = rotarDerecha(n); // dos rojos seguidos
    if (esRoja(n.izq) && esRoja(n.der)) {
        n.roja = true; // el rojo sube
        n.izq.roja = n.der.roja = false;
    }
    return n;
}

Nodo insertar(Nodo raiz, int x) {
    raiz = mete(raiz, x);
    raiz.roja = false; // la raíz, siempre negra
    return raiz;
}

int negros(Nodo n) { // por cualquier camino da lo mismo
    return n == null ? 0 : negros(n.izq) + (n.roja ? 0 : 1);
}

List<Integer> enOrden(Nodo n) {
    var sale = new ArrayList<Integer>();
    if (n != null) {
        sale.addAll(enOrden(n.izq));
        sale.add(n.valor);
        sale.addAll(enOrden(n.der));
    }
    return sale;
}
// @fin

void main() {
    Nodo raiz = null;
    raiz = insertar(raiz, 1);
    raiz = insertar(raiz, 2);
    raiz = insertar(raiz, 3);
    raiz = insertar(raiz, 4);
    raiz = insertar(raiz, 5);
    raiz = insertar(raiz, 6);
    raiz = insertar(raiz, 7);
    IO.println(negros(raiz));
    IO.println(enOrden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
