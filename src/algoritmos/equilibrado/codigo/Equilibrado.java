// @mostrar
final Map<Character, Character> PAREJA = Map.of(')', '(', ']', '[', '}', '{');

boolean equilibrado(String texto) {
    Deque<Character> pila = new ArrayDeque<>();
    for (char c : texto.toCharArray()) {
        if (PAREJA.containsValue(c)) {
            pila.push(c);
        } else if (PAREJA.containsKey(c)) {
            if (pila.isEmpty() || !pila.pop().equals(PAREJA.get(c))) return false;
        }
    }
    return pila.isEmpty();
}
// @fin

void main() {
    for (String texto : List.of("{[()]}", "([)]", "(()", "f(a[0])")) {
        System.out.println(equilibrado(texto) ? "si" : "no");
    }
}
