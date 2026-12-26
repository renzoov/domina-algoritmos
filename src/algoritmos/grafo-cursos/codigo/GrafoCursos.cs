var p = Necesarios(5, [(0, 1), (1, 3), (0, 2), (3, 4)])!;
Console.WriteLine((p[4].Contains(0) ? "si" : "no") + " " + (p[4].Contains(2) ? "si" : "no"));

// @mostrar
static HashSet<int>[]? Necesarios(int n, (int Antes, int Despues)[] requisitos)
{
    var abre = requisitos.ToLookup(r => r.Antes, r => r.Despues); // qué cursos abre cada uno
    var faltan = new int[n];
    foreach (var r in requisitos) faltan[r.Despues]++;
    var previos = Enumerable.Range(0, n).Select(_ => new HashSet<int>()).ToArray(); // lo que hace falta para cada uno
    var listos = Enumerable.Range(0, n).Where(c => faltan[c] == 0).ToList();
    for (int i = 0; i < listos.Count; i++) // la lista crece mientras se recorre
    {
        int c = listos[i];
        foreach (int d in abre[c])
        {
            previos[d].UnionWith(previos[c]); // hereda lo de c…
            previos[d].Add(c); // …y el propio c
            if (--faltan[d] == 0) listos.Add(d);
        }
    }
    return listos.Count == n ? previos : null; // null: se piden en círculo
}
// @fin
