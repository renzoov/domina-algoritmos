// @mostrar
List<Integer> comprime(String t, String letras) {
    var dic = new HashMap<String, Integer>();
    for (var c : letras.split("")) dic.put(c, dic.size());
    var sale = new ArrayList<Integer>();
    var w = "";
    for (var c : t.split("")) {
        if (dic.containsKey(w + c)) w += c; // se alarga mientras se conozca
        else {
            sale.add(dic.get(w));
            dic.put(w + c, dic.size()); // entrada nueva: lo conocido y una letra más
            w = c;
        }
    }
    sale.add(dic.get(w));
    return sale;
}

String descomprime(List<Integer> codigos, String letras) {
    var dic = new ArrayList<>(List.of(letras.split("")));
    var w = dic.get(codigos.getFirst());
    var sale = new StringBuilder(w);
    for (int k : codigos.subList(1, codigos.size())) {
        var e = k < dic.size() ? dic.get(k) : w + w.charAt(0); // el código que aún se está creando
        sale.append(e);
        dic.add(w + e.charAt(0)); // la misma entrada que creó el otro
        w = e;
    }
    return sale.toString();
}
// @fin

void main() {
    var c = comprime("ABABABA", "AB");
    IO.println(String.join(" ", c.stream().map(String::valueOf).toList()));
    IO.println(descomprime(c, "AB"));
}
