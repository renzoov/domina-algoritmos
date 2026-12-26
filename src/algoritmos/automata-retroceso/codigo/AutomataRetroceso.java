// @mostrar
int pasos(int n, int i) { // el texto son n letras a, sin ninguna b
    int cuenta = 0;
    for (int fin = n; fin > i; fin--) { // un a+ desde i: primero, todo lo que pueda; después, una menos
        cuenta += 1 + pasos(n, fin); // otra vuelta del + de fuera; la b nunca aparece
    }
    return cuenta;
}
// @fin

void main() {
    for (int n : new int[]{5, 10, 20}) IO.println(pasos(n, 0));
}
