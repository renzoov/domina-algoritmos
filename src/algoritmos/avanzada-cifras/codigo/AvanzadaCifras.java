// @mostrar
long sinCuatro(long n) {
    long libres = 0; // los que ya van por debajo del límite
    boolean pegado = true; // si el límite sigue valiendo
    for (char letra : String.valueOf(n).toCharArray()) {
        int cifra = letra - '0';
        libres *= 9; // a los libres les vale cualquiera menos el 4
        if (pegado) libres += cifra > 4 ? cifra - 1 : cifra; // las menores que la del límite, sin el 4
        pegado = pegado && cifra != 4;
    }
    return pegado ? libres + 1 : libres; // el propio límite, si no lleva ningún 4
}
// @fin

void main() {
    IO.println(sinCuatro(2745));
    IO.println(sinCuatro(1000000000));
}
