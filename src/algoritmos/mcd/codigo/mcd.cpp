#include <iostream>

// @mostrar
int mcd(int a, int b) {
    while (b != 0) {
        int resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}
// @fin

// Cada línea de la entrada trae dos números
int main() {
    int a, b;
    while (std::cin >> a >> b) std::cout << mcd(a, b) << "\n";
}
