// @mostrar
long conTabla(int n) { // para n de 1 en adelante
    var tabla = new long[n + 1];
    tabla[1] = 1;
    for (int i = 2; i <= n; i++) tabla[i] = tabla[i - 1] + tabla[i - 2];
    return tabla[n];
}

long conDos(int n) {
    long a = 0, b = 1; // fib(0) y fib(1)
    for (int i = 0; i < n; i++) { // avanzan una casilla
        long suma = a + b;
        a = b;
        b = suma;
    }
    return a;
}
// @fin

void main() {
    IO.println(conTabla(50));
    IO.println(conDos(50));
}
