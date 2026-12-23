// @mostrar
int evaluar(String expresion) {
    Deque<Integer> pila = new ArrayDeque<>();
    for (String pieza : expresion.split(" ")) {
        if (!"+-*/".contains(pieza)) {
            pila.push(Integer.parseInt(pieza));
            continue;
        }
        int b = pila.pop(); // el de arriba es el segundo
        int a = pila.pop();
        pila.push(switch (pieza) {
            case "+" -> a + b;
            case "-" -> a - b;
            case "*" -> a * b;
            default -> a / b;
        });
    }
    return pila.pop();
}
// @fin

void main() {
    IO.println(evaluar("3 4 2 * +"));
    IO.println(evaluar("8 2 - 3 /"));
}
