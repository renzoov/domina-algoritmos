// @mostrar
class Nodo {
    int valor, prio;
    Nodo izq, der;
    Nodo(int valor) {
        this.valor = valor;
        // Aquí iría Math.random(). Con esta cuenta sale siempre lo mismo
        prio = valor * 40503 % 65536;
    }
}

Nodo rotarDerecha(Nodo n) {
    Nodo sube = n.izq;
    n.izq = sube.der;
    sube.der = n;
    return sube;
}

Nodo rotarIzquierda(Nodo n) {
    Nodo sube = n.der;
    n.der = sube.izq;
    sube.izq = n;
    return sube;
}

Nodo insertar(Nodo n, int x) {
    if (n == null) return new Nodo(x);
    if (x < n.valor) {
        n.izq = insertar(n.izq, x);
        if (n.izq.prio > n.prio) return rotarDerecha(n); // el hijo manda más: sube
    } else if (x > n.valor) {
        n.der = insertar(n.der, x);
        if (n.der.prio > n.prio) return rotarIzquierda(n);
    }
    return n;
}

int altura(Nodo n) {
    return n == null ? -1 : 1 + Math.max(altura(n.izq), altura(n.der));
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
    IO.println(altura(raiz));
    IO.println(enOrden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
