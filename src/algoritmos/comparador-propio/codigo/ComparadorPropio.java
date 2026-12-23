void main() {
    // @mostrar
    List<Integer> numeros = new ArrayList<>(List.of(10, 9, 1, 25));
    numeros.sort((a, b) -> Integer.compare(b, a)); // no uses b - a

    List<String> palabras = new ArrayList<>(List.of("pera", "uva", "sandia", "melon"));
    palabras.sort(Comparator.comparingInt(String::length));
    // @fin

    IO.println(String.join(" ", numeros.stream().map(String::valueOf).toList()));
    IO.println(String.join(" ", palabras));
}
