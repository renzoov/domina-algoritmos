// @mostrar
long fib(int n) {
    return calcula(n, new Long[n + 1]);
}

long calcula(int k, Long[] apuntado) {
    if (k < 2) return k;
    if (apuntado[k] == null) { // la primera vez
        apuntado[k] = calcula(k - 1, apuntado) + calcula(k - 2, apuntado);
    }
    return apuntado[k]; // las demás, se lee
}
// @fin

void main() {
    IO.println(fib(6));
    IO.println(fib(50));
}
