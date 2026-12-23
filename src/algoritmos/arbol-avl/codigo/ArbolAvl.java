// @mostrar
class Nodo {
    int valor;
    int alto = 0; // se guarda para no recalcularla
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
}

int alto(Nodo n) {
    return n == null ? -1 : n.alto;
}

void medir(Nodo n) {
    n.alto = 1 + Math.max(alto(n.izq), alto(n.der));
}

Nodo rotarDerecha(Nodo n) {
    Nodo sube = n.izq;
    n.izq = sube.der;
    sube.der = n;
    medir(n); // primero el que baja
    medir(sube);
    return sube;
}

Nodo rotarIzquierda(Nodo n) {
    Nodo sube = n.der;
    n.der = sube.izq;
    sube.izq = n;
    medir(n);
    medir(sube);
    return sube;
}

Nodo equilibrar(Nodo n) {
    medir(n);
    int resta = alto(n.izq) - alto(n.der);
    if (resta > 1) { // pesa a la izquierda
        if (alto(n.izq.izq) < alto(n.izq.der)) n.izq = rotarIzquierda(n.izq); // era un zigzag
        return rotarDerecha(n);
    }
    if (resta < -1) { // pesa a la derecha
        if (alto(n.der.der) < alto(n.der.izq)) n.der = rotarDerecha(n.der);
        return rotarIzquierda(n);
    }
    return n;
}

Nodo insertar(Nodo n, int x) {
    if (n == null) return new Nodo(x);
    if (x < n.valor) n.izq = insertar(n.izq, x);
    else if (x > n.valor) n.der = insertar(n.der, x);
    return equilibrar(n); // lo único nuevo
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
    IO.println(alto(raiz));
    IO.println(enOrden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
