// @mostrar
enum Estado { INICIO, SIGNO, NUMERO, MAL }

Estado sigue(Estado e, char c) { // una letra, una flecha
    if (c >= '0' && c <= '9') return Estado.NUMERO;
    if (e == Estado.INICIO && (c == '+' || c == '-')) return Estado.SIGNO;
    return Estado.MAL; // no hay flecha: rechazado
}

boolean acepta(String texto) {
    var estado = Estado.INICIO;
    for (char c : texto.toCharArray()) {
        estado = sigue(estado, c);
        if (estado == Estado.MAL) return false;
    }
    return estado == Estado.NUMERO; // ¿acaba en un estado final?
}
// @fin

void main() {
    for (var t : List.of("-42", "4-2", "-")) IO.println(acepta(t) ? "si" : "no");
}
