// @mostrar
int[] unBit(int x, int p) {
    return new int[] {
        (x >> p) & 1,  // consultar: 0 o 1
        x | (1 << p),  // encender
        x & ~(1 << p), // apagar
        x ^ (1 << p)   // cambiar
    };
}
// @fin

void main() {
    IO.println(Arrays.stream(unBit(42, 3)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(Arrays.stream(unBit(42, 2)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
