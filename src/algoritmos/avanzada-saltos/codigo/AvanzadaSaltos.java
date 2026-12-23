// @mostrar
int saltos(int[] premios, int k) {
    int n = premios.length;
    var d = new int[n]; // d[i]: lo mejor al llegar a i
    var cola = new ArrayDeque<Integer>(); // posiciones, de mejor a peor
    for (int i = 0; i < n; i++) {
        if (!cola.isEmpty() && cola.peekFirst() < i - k) cola.pollFirst(); // se quedó demasiado atrás
        d[i] = premios[i] + (cola.isEmpty() ? 0 : d[cola.peekFirst()]);
        while (!cola.isEmpty() && d[cola.peekLast()] <= d[i]) cola.pollLast(); // nunca volverá a ganar
        cola.addLast(i);
    }
    return d[n - 1];
}
// @fin

void main() {
    var xs = new int[]{2, -1, -4, 3, -2, -5, 4};
    IO.println(saltos(xs, 3));
}
