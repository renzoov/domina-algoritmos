// @mostrar
int cuentaUnos(int x) { // ya hecho: Integer.bitCount(x)
    int unos = 0;
    while (x != 0) {
        x &= x - 1; // apaga el último 1
        unos++;
    }
    return unos;
}
// @fin

void main() {
    IO.println(cuentaUnos(44));
    IO.println(cuentaUnos(255));
}
