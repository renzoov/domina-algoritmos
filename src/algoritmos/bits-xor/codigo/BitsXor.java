// @mostrar
int sinPareja(int[] xs) {
    int r = 0;
    for (int x : xs) r ^= x; // los iguales se anulan
    return r;
}
// @fin

void main() {
    var xs = new int[]{4, 7, 9, 7, 4};
    IO.println(sinPareja(xs));
}
