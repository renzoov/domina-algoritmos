// @mostrar
int mochila(int[][] cajas, int caben) { // {valor, kilos}, de más a menos valor por kilo
    return probar(cajas, 0, 0, caben, 0);
}

int probar(int[][] cajas, int k, int valor, int quedan, int mejor) { // devuelve el mejor hasta ahora
    mejor = Math.max(mejor, valor);
    if (techo(cajas, k, valor, quedan) <= mejor) return mejor; // ni con suerte mejora: se corta
    int v = cajas[k][0], kilos = cajas[k][1];
    if (kilos <= quedan) mejor = probar(cajas, k + 1, valor + v, quedan - kilos, mejor); // con la caja
    return probar(cajas, k + 1, valor, quedan, mejor); // sin la caja
}

double techo(int[][] cajas, int k, int valor, int quedan) { // lo máximo, si se pudieran partir
    for (; k < cajas.length; k++) {
        int v = cajas[k][0], kilos = cajas[k][1];
        if (kilos > quedan) return valor + (double) v * quedan / kilos;
        valor += v;
        quedan -= kilos;
    }
    return valor;
}
// @fin

void main() {
    int[][] cs = {{40, 2}, {60, 4}, {50, 5}, {18, 6}};
    IO.println(mochila(cs, 10));
}
