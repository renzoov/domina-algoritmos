// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

Nodo borrar(Nodo n, int x) {
    if (n == null) return null; // no estaba
    if (x < n.valor) n.izq = borrar(n.izq, x);
    else if (x > n.valor) n.der = borrar(n.der, x);
    else if (n.izq == null) return n.der; // cero hijos, o solo el derecho
    else if (n.der == null) return n.izq; // solo el izquierdo
    else { // dos: sube el menor de la derecha
        Nodo menor = n.der;
        while (menor.izq != null) menor = menor.izq;
        n.valor = menor.valor;
        n.der = borrar(n.der, menor.valor);
    }
    return n;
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
    Nodo raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
    raiz = borrar(raiz, 4);
    IO.println(enOrden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    raiz = borrar(raiz, 10);
    IO.println(enOrden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    raiz = borrar(raiz, 3);
    IO.println(enOrden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
