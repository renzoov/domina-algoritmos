// @mostrar
record Trozo(int ini, int fin) {}

class Estado { // su letra y hasta dos salidas
    char letra = '-';
    String a = "-", b = "-";
}

List<Estado> es = new ArrayList<>();

int nuevo() {
    es.add(new Estado());
    return es.size() - 1;
}

void compila(String posfija) {
    var pila = new ArrayDeque<Trozo>();
    for (char c : posfija.toCharArray()) {
        if (c == '.') { // una detrás de otra
            Trozo y = pila.pop(), x = pila.pop();
            es.get(x.fin()).a = "" + y.ini();
            pila.push(new Trozo(x.ini(), y.fin()));
        } else if (c == '|') { // una u otra
            Trozo y = pila.pop(), x = pila.pop();
            int i = nuevo(), f = nuevo();
            es.get(i).a = "" + x.ini();
            es.get(i).b = "" + y.ini();
            es.get(x.fin()).a = es.get(y.fin()).a = "" + f;
            pila.push(new Trozo(i, f));
        } else if (c == '*') { // cero o más veces
            var x = pila.pop();
            int i = nuevo(), f = nuevo();
            es.get(i).a = "" + x.ini();
            es.get(i).b = "" + f;
            es.get(x.fin()).a = "" + i; // la vuelta
            pila.push(new Trozo(i, f));
        } else { // una letra
            int i = nuevo(), f = nuevo();
            es.get(i).letra = c;
            es.get(i).a = "" + f;
            pila.push(new Trozo(i, f));
        }
    }
}
// @fin

void main() {
    compila("ab|*c.");
    for (int i = 0; i < es.size(); i++) IO.println(i + " " + es.get(i).letra + " " + es.get(i).a + " " + es.get(i).b);
}
