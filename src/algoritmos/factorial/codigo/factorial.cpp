#include <iostream>

// @mostrar
long long factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}
// @fin

// Cada línea de la entrada trae un número
int main() {
    int n;
    while (std::cin >> n) std::cout << factorial(n) << "\n";
}
