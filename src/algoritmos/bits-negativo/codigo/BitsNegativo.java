// @mostrar
String enBits(int x) { // en 8 bits
    return Integer.toBinaryString((x & 0xFF) | 0x100).substring(1); // el 0x100 guarda los ceros de delante
}

int conSigno(int b) { // de 0 a 255 → de -128 a 127
    return (byte) b; // al pasar a byte, Java lo lee con signo
}
// @fin

void main() {
    IO.println(enBits(-5));
    IO.println(conSigno(251));
}
