// @mostrar
record Nodo(int valor, Nodo izq, Nodo der) {}

int baja(Nodo n, int suma, int k, Map<Integer, Integer> vistas) {
    if (n == null) return 0;
    suma += n.valor();
    int cuantos = vistas.getOrDefault(suma - k, 0); // caminos que acaban en n
    vistas.merge(suma, 1, Integer::sum);
    cuantos += baja(n.izq(), suma, k, vistas) + baja(n.der(), suma, k, vistas);
    vistas.merge(suma, -1, Integer::sum); // al salir, se borra la huella
    return cuantos;
}

int caminos(Nodo raiz, int k) {
    return baja(raiz, 0, k, new HashMap<>(Map.of(0, 1))); // sumas desde la raíz, solo de esta rama
}
// @fin

void main() {
    IO.println(caminos(new Nodo(10, new Nodo(5, new Nodo(3, new Nodo(3, null, null), new Nodo(-2, null, null)), new Nodo(2, null, new Nodo(1, null, null))), new Nodo(-3, null, new Nodo(11, null, null))), 8));
}
