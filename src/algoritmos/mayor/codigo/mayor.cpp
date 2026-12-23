#include <iostream>
#include <sstream>
#include <string>
#include <vector>

// @mostrar
int mayor(const std::vector<int>& lista) {
    int candidato = lista[0];
    for (int numero : lista) {
        if (numero > candidato) {
            candidato = numero;
        }
    }
    return candidato;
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
        if (!lista.empty()) std::cout << mayor(lista) << "\n";
    }
}
