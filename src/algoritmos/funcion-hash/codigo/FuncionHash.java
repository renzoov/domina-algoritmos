// @mostrar
int casilla(String texto, int casillas) {
    int h = 0;
    for (char c : texto.toCharArray()) {
        h = (h * 31 + c) % casillas;
    }
    return h;
}
// @fin

void main() {
    IO.println(casilla("amor", 101));
    IO.println(casilla("roma", 101));
}
