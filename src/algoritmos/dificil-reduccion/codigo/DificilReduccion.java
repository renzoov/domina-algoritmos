// @mostrar
List<Integer> todosAmigos(boolean[][] son, int k) { // un grupo de k en el que todos se conocen
    for (int m = 0; m < 1 << son.length; m++) {
        int cual = m;
        var g = IntStream.range(0, son.length).filter(i -> (cual >> i & 1) == 1).boxed().toList();
        if (g.size() == k && g.stream().allMatch(a -> g.stream().allMatch(b -> a.equals(b) || son[a][b]))) return g;
    }
    return null;
}

List<Integer> nadieSeConoce(boolean[][] son, int k) { // no se resuelve: se traduce
    var alReves = new boolean[son.length][son.length];
    for (int a = 0; a < son.length; a++)
        for (int b = 0; b < son.length; b++) alReves[a][b] = !son[a][b];
    return todosAmigos(alReves, k);
}
// @fin

void main() {
    var son = new boolean[6][6];
    for (int[] p : new int[][]{{0, 1}, {0, 2}, {1, 2}, {1, 3}, {2, 4}, {3, 4}, {3, 5}, {4, 5}}) son[p[0]][p[1]] = son[p[1]][p[0]] = true;
    for (var g : List.of(todosAmigos(son, 3), nadieSeConoce(son, 2)))
        IO.println(String.join(" ", g.stream().map(String::valueOf).toList()));
}
