var a = Arbol("pan sal sol mar luz pez rio uva".Split(' '));
var b = Arbol("pan sal sol mar luz pes rio uva".Split(' '));
Console.WriteLine(a[^1][0] == b[^1][0] ? "si" : "no");
Console.WriteLine(string.Join(" ", Distintos(a, b, a.Count - 1)));

// @mostrar
static long Mezcla(string texto) => // de juguete: en serio se usa SHA-256
    texto.Aggregate(2026L, (h, letra) => (h * 48271 + letra) % 2147483647);

static List<long[]> Arbol(string[] bloques)
{
    List<long[]> niveles = [[.. bloques.Select(Mezcla)]]; // abajo, un hash por bloque
    while (niveles[^1].Length > 1)
        niveles.Add([.. niveles[^1].Chunk(2).Select(p => Mezcla($"{p[0]},{p[^1]}"))]);
    return niveles; // arriba, uno solo: la raíz
}

static IEnumerable<int> Distintos(List<long[]> a, List<long[]> b, int nivel, int i = 0)
{
    if (i >= a[nivel].Length || a[nivel][i] == b[nivel][i]) return []; // iguales: no hace falta mirar debajo
    if (nivel == 0) return [i];
    return Distintos(a, b, nivel - 1, 2 * i).Concat(Distintos(a, b, nivel - 1, 2 * i + 1));
}
// @fin
