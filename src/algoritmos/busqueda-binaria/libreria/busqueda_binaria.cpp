#include <algorithm>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

// @mostrar
int buscar(const std::vector<int>& lista, int objetivo) {
    auto i = std::lower_bound(lista.begin(), lista.end(), objetivo);
    return i != lista.end() && *i == objetivo ? int(i - lista.begin()) : -1;
}
// @fin

// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
int main() {
    std::string linea;
    while (std::getline(std::cin, linea)) {
        std::istringstream campos(linea);
        int objetivo, numero;
        if (!(campos >> objetivo)) continue;
        std::vector<int> lista;
        while (campos >> numero) lista.push_back(numero);
        std::cout << buscar(lista, objetivo) << "\n";
    }
}
