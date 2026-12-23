void main() {
    // @mostrar
    String texto = "sol,mar,luz";
    int largo = texto.length();                     // 11
    String tramo = texto.substring(4, 7);           // mar
    int donde = texto.indexOf("mar");               // 4; -1 si no está
    String grande = texto.toUpperCase();            // SOL,MAR,LUZ
    String nuevo = texto.replace("mar", "rio");     // sol,rio,luz
    List<String> partes = List.of(texto.split(",")); // sol / mar / luz
    String unido = String.join("-", partes.reversed()); // luz-mar-sol
    // @fin
    IO.println(largo);
    IO.println(tramo);
    IO.println(donde);
    IO.println(grande);
    IO.println(nuevo);
    IO.println(unido);
}
