#include <iostream>
#include <sstream>
#include <string>
#include <utility>
#include <vector>

// @mostrar
void invertir(std::vector<int>& lista) {
    int izquierda = 0;
    int derecha = static_cast<int>(lista.size()) - 1;
    while (izquierda < derecha) {
        std::swap(lista[izquierda], lista[derecha]);
        izquierda++;
        derecha--;
    }
}
// @fin

// Cada línea de la entrada trae una lista
int main() {
    std::string linea;
    while (std::getline(std::cin, linea)) {
        std::istringstream campos(linea);
        std::vector<int> lista;
        int numero;
        while (campos >> numero) lista.push_back(numero);
        if (lista.empty()) continue;
        invertir(lista);
        for (std::size_t i = 0; i < lista.size(); i++) std::cout << (i ? " " : "") << lista[i];
        std::cout << "\n";
    }
}
