// @mostrar
List<String> grupos(String[] cosas) {
    var todos = new ArrayList<String>();
    for (int g = 0; g < 1 << cosas.length; g++) { // de 0 a 2^n - 1
        var dentro = new ArrayList<String>();
        for (int k = 0; k < cosas.length; k++) {
            if ((g >> k & 1) == 1) dentro.add(cosas[k]);
        }
        todos.add(dentro.isEmpty() ? "nada" : String.join("+", dentro));
    }
    return todos;
}
// @fin

void main() {
    var xs = new String[]{"pan", "uva", "sal"};
    IO.println(String.join(" ", grupos(xs)));
}
