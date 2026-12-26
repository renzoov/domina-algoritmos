import java.util.regex.*;

// @mostrar
static final Pattern FECHA = Pattern.compile("(\\d{4})-(\\d{2})-(\\d{2})"); // las barras, dobles

List<String> fechas(String texto) {
    return FECHA.matcher(texto).results().map(MatchResult::group).toList();
}

String darLaVuelta(String texto) {
    return FECHA.matcher(texto).replaceAll("$3/$2/$1"); // cada paréntesis, por su número
}
// @fin

void main() {
    var t = "del 2026-12-25 al 2027-01-06";
    IO.println(String.join(" ", fechas(t)));
    IO.println(darLaVuelta(t));
}
