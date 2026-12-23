// @mostrar
int mcd(int a, int b) {
    while (b != 0) {
        int resto = a % b;
        a = b; // el divisor y el resto
        b = resto;
    }
    return a;
}

int mcm(int a, int b) {
    return a / mcd(a, b) * b; // dividir antes, para que no crezca
}
// @fin

void main() {
    IO.println(mcd(48, 18));
    IO.println(mcm(48, 18));
}
