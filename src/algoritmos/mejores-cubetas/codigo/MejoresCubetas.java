// @mostrar
List<Integer> masFrecuentes(int[] xs, int k) {
    var veces = new LinkedHashMap<Integer, Integer>();
    for (int x : xs) veces.merge(x, 1, Integer::sum);
    var cubetas = new ArrayList<List<Integer>>(); // cubetas[v]: los que salen v veces
    for (int v = 0; v <= xs.length; v++) cubetas.add(new ArrayList<>());
    veces.forEach((x, v) -> cubetas.get(v).add(x));
    var sale = new ArrayList<Integer>();
    for (var cubeta : cubetas.reversed()) // de más veces a menos
        for (int x : cubeta)
            if (sale.size() < k) sale.add(x);
    return sale;
}
// @fin

void main() {
    IO.println(String.join(" ", masFrecuentes(new int[]{5, 3, 5, 9, 3, 5, 7}, 2).stream().map(String::valueOf).toList()));
}
