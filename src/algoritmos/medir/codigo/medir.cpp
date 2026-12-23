#include <algorithm>
#include <chrono>
#include <iostream>
#include <limits>

// @mostrar
template <typename Tarea>
double medir(Tarea tarea, int veces) {
    using reloj = std::chrono::steady_clock;
    double mejor = std::numeric_limits<double>::infinity();
    for (int i = 0; i < veces; i++) {
        auto inicio = reloj::now();
        tarea();
        std::chrono::duration<double, std::milli> tiempo = reloj::now() - inicio;
        mejor = std::min(mejor, tiempo.count());
    }
    return mejor;
}
// @fin

int main() {
    volatile long long total = 0;
    double tiempo = medir([&] { for (int i = 0; i < 100000; i++) total = total + i; }, 5);
    std::cout << (tiempo >= 0 && tiempo < 10000 ? "medido" : "error") << "\n";
}
