// @mostrar
record Nodo(int valor, Nodo izq, Nodo der) {}

int mejor = 0;

int hondo(Nodo n) { // ramas hasta su hoja más lejana
    if (n == null) return -1;
    int izq = hondo(n.izq()) + 1, der = hondo(n.der()) + 1;
    mejor = Math.max(mejor, izq + der); // el camino que gira en n
    return Math.max(izq, der); // arriba solo puede subir un lado
}

int diametro(Nodo raiz) {
    mejor = 0;
    hondo(raiz);
    return mejor;
}
// @fin

void main() {
    IO.println(diametro(new Nodo(1, new Nodo(2, new Nodo(4, new Nodo(6, null, null), null), new Nodo(5, null, new Nodo(7, null, null))), null)));
}
