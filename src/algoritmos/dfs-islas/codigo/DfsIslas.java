// @mostrar
int islas(String[] mapa) {
    var m = new char[mapa.length][]; // una copia que se puede cambiar
    for (int f = 0; f < mapa.length; f++) m[f] = mapa[f].toCharArray();
    int cuantas = 0;
    for (int f = 0; f < m.length; f++) {
        for (int c = 0; c < m[f].length; c++) {
            if (m[f][c] == '#') { // tierra nueva: otra isla
                cuantas++;
                inunda(m, f, c);
            }
        }
    }
    return cuantas;
}

void inunda(char[][] m, int f, int c) {
    if (f < 0 || f >= m.length || c < 0 || c >= m[f].length || m[f][c] != '#') return;
    m[f][c] = '.';
    inunda(m, f - 1, c);
    inunda(m, f + 1, c);
    inunda(m, f, c - 1);
    inunda(m, f, c + 1);
}
// @fin

void main() {
    var m = new String[]{"##..#", "#...#", "..#..", "##.##"};
    IO.println(islas(m));
}
