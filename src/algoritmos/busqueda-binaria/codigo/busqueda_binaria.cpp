#include <iostream>
#include <sstream>
#include <string>
#include <vector>

// @mostrar
int busqueda_binaria(const std::vector<int>& lista, int objetivo) {
    int izquierda = 0, derecha = (int)lista.size() - 1; // @paso inicio
    while (izquierda <= derecha) {
        int medio = izquierda + (derecha - izquierda) / 2; // @paso medio
        if (lista[medio] == objetivo) { // @paso comparar
            return medio; // @paso encontrado
        }
        if (lista[medio] < objetivo) {
            izquierda = medio + 1; // @paso subir
        } else {
            derecha = medio - 1; // @paso bajar
        }
    }
    return -1; // @paso noesta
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
        std::cout << busqueda_binaria(lista, objetivo) << "\n";
    }
}
