import java.nio.charset.StandardCharsets;

void main() {
    // @mostrar
    String texto = "año👍";
    int largo = texto.length();                 // 5: unidades de UTF-16
    int[] puntos = texto.codePoints().toArray();
    byte[] datos = texto.getBytes(StandardCharsets.UTF_8);
    // @fin
    IO.println(puntos.length + " " + datos.length);
    IO.println(String.join(" ", Arrays.stream(puntos).mapToObj(String::valueOf).toList()));
}
