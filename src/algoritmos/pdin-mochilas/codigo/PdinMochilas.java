// @mostrar
int unaVez(int[] xs, int meta) {
    var d = new int[meta + 1];
    d[0] = 1;
    for (int x : xs)
        for (int s = meta; s >= x; s--) d[s] += d[s - x]; // de mayor a menor: cada x se usa una vez
    return d[meta];
}

int sinLimite(int[] xs, int meta) {
    var d = new int[meta + 1];
    d[0] = 1;
    for (int x : xs)
        for (int s = x; s <= meta; s++) d[s] += d[s - x]; // de menor a mayor: x se puede repetir
    return d[meta];
}

int conOrden(int[] xs, int meta) {
    var d = new int[meta + 1];
    d[0] = 1;
    for (int s = 1; s <= meta; s++) // las sumas, por fuera
        for (int x : xs) if (x <= s) d[s] += d[s - x]; // cualquiera puede ser el último
    return d[meta];
}
// @fin

void main() {
    int[] xs = {1, 2, 3};
    IO.println(unaVez(xs, 4) + " " + sinLimite(xs, 4) + " " + conOrden(xs, 4));
}
