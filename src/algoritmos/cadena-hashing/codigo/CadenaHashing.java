// @mostrar
static final long BASE = 256, M = 1_000_003;

class Huellas {
    long[] h, pot; // h[i]: huella de las i primeras letras

    Huellas(String t) {
        h = new long[t.length() + 1];
        pot = new long[t.length() + 1];
        pot[0] = 1;
        for (int i = 0; i < t.length(); i++) {
            h[i + 1] = (h[i] * BASE + t.charAt(i)) % M;
            pot[i + 1] = pot[i] * BASE % M;
        }
    }

    long tramo(int i, int j) { // huella de t[i..j), sin mirar las letras
        return (h[j] + M - h[i] * pot[j - i] % M) % M;
    }
}
// @fin

void main() {
    var x = new Huellas("banana");
    IO.println(x.tramo(1, 4) == x.tramo(3, 6) ? "si" : "no");
    IO.println(x.tramo(0, 3) == x.tramo(1, 4) ? "si" : "no");
}
