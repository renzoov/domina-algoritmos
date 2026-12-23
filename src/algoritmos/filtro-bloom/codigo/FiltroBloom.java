// @mostrar
class FiltroBloom {
    BitSet bits = new BitSet();
    int m;

    FiltroBloom(int m) { this.m = m; }

    IntStream casillas(String s) {
        return IntStream.of(31, 37, 41).map(k -> { // tres funciones hash
            int h = 0;
            for (char letra : s.toCharArray()) h = (h * k + letra) % 1_000_003;
            return h % m;
        });
    }

    void agrega(String s) { casillas(s).forEach(bits::set); }

    boolean quiza(String s) { return casillas(s).allMatch(bits::get); } // false es seguro
}
// @fin

void main() {
    var f = new FiltroBloom(16);
    f.agrega("sol");
    f.agrega("mar");
    IO.println(f.quiza("sol") ? "si" : "no");
    IO.println(f.quiza("luz") ? "si" : "no");
    IO.println(f.quiza("rio") ? "si" : "no");
}
