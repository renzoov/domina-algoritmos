void main() {
    // @mostrar
    Map<String, Integer> edades = new HashMap<>(Map.of("ana", 31, "beto", 25));
    edades.put("caro", 40);                       // agregar o cambiar
    int ana = edades.get("ana");                  // 31
    int falta = edades.getOrDefault("zoe", 0);    // 0: no está
    if (edades.containsKey("beto")) {             // preguntar
        edades.remove("beto");                    // quitar
    }
    int cuantos = edades.size();                  // 2
    int suma = 0;
    for (var par : edades.entrySet()) {           // recorrer
        suma += par.getValue();                   // 71
    }
    // @fin
    IO.println(ana);
    IO.println(falta);
    IO.println(cuantos);
    IO.println(suma);
}
