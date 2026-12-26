// @mostrar
int[] menosUno(int[] xs) {
    var sale = new int[xs.length];
    int antes = 1, despues = 1;
    for (int i = 0; i < xs.length; i++) {
        sale[i] = antes; // producto de los de su izquierda
        antes *= xs[i];
    }
    for (int i = xs.length - 1; i >= 0; i--) {
        sale[i] *= despues; // por el de los de su derecha
        despues *= xs[i];
    }
    return sale;
}
// @fin

void main() {
    IO.println(String.join(" ", Arrays.stream(menosUno(new int[]{2, 3, 4, 5})).mapToObj(String::valueOf).toList()));
}
