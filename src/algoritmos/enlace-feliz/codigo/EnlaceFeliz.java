// @mostrar
int sigue(int n) { // la «flecha» de n
    int s = 0;
    for (; n > 0; n /= 10) s += (n % 10) * (n % 10);
    return s;
}

boolean llegaAUno(int n) {
    int lento = n, rapido = n;
    do {
        lento = sigue(lento);
        rapido = sigue(sigue(rapido));
    } while (lento != rapido); // siempre acaban en un ciclo
    return lento == 1; // el del 1 se señala a sí mismo
}
// @fin

void main() {
    IO.println((llegaAUno(19) ? "si" : "no") + " " + (llegaAUno(4) ? "si" : "no"));
}
