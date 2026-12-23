// @mostrar
int espera(int[] minutos) {
    int total = 0, reloj = 0;
    for (int m : minutos) {
        total += reloj; // lo que ha esperado esta persona
        reloj += m;
    }
    return total;
}
// @fin

void main() {
    var xs = new int[]{6, 1, 4, 2};
    var ys = new int[]{1, 2, 4, 6};
    IO.println(espera(xs));
    IO.println(espera(ys));
}
