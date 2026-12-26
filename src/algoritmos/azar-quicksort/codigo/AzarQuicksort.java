// @mostrar
void cambia(int[] xs, int i, int j) {
    int t = xs[i];
    xs[i] = xs[j];
    xs[j] = t;
}

int comparaciones(int[] lista, boolean alAzar) {
    var xs = lista.clone();
    long semilla = 2026;
    int cuenta = 0;
    var pendientes = new ArrayDeque<int[]>(); // una pila en vez de recursión: aquí se haría muy honda
    pendientes.push(new int[]{0, xs.length - 1});
    while (!pendientes.isEmpty()) {
        var t = pendientes.pop();
        int a = t[0], b = t[1];
        if (a >= b) continue;
        if (alAzar) {
            semilla = semilla * 48271 % 2147483647;
            cambia(xs, a + (int) (semilla % (b - a + 1)), b); // cualquiera del tramo, al final
        }
        int corte = a;
        for (int i = a; i < b; i++) {
            cuenta++;
            if (xs[i] < xs[b]) cambia(xs, i, corte++);
        }
        cambia(xs, corte, b);
        pendientes.push(new int[]{a, corte - 1});
        pendientes.push(new int[]{corte + 1, b});
    }
    return cuenta;
}
// @fin

void main() {
    var xs = IntStream.range(0, 1000).toArray();
    IO.println(comparaciones(xs, false) + " " + comparaciones(xs, true));
}
