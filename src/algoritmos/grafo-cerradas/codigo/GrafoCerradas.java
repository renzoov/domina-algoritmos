// @mostrar
void hunde(char[][] m, int f, int c) {
    if (f < 0 || c < 0 || f == m.length || c == m[0].length || m[f][c] != '1') return;
    m[f][c] = '0';
    hunde(m, f + 1, c);
    hunde(m, f - 1, c);
    hunde(m, f, c + 1);
    hunde(m, f, c - 1);
}

int islas(String[] mapa, boolean soloInteriores) {
    var m = Arrays.stream(mapa).map(String::toCharArray).toArray(char[][]::new); // una copia: se va a borrar
    int alto = m.length, ancho = m[0].length, cuantas = 0;
    if (soloInteriores) { // primero, fuera las que tocan el borde
        for (int f = 0; f < alto; f++) { hunde(m, f, 0); hunde(m, f, ancho - 1); }
        for (int c = 0; c < ancho; c++) { hunde(m, 0, c); hunde(m, alto - 1, c); }
    }
    for (int f = 0; f < alto; f++)
        for (int c = 0; c < ancho; c++)
            if (m[f][c] == '1') { // una que no se había visto
                cuantas++;
                hunde(m, f, c);
            }
    return cuantas;
}
// @fin

void main() {
    String[] mapa = {"0000011", "0110001", "0100100", "0000100", "1000000"};
    IO.println(islas(mapa, false) + " " + islas(mapa, true));
}
