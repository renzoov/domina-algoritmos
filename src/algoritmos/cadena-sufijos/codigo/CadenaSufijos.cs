var t = "banana";
var s = ArregloDeSufijos(t);
Console.WriteLine(string.Join(" ", s));
Console.WriteLine(string.Join(" ", Buscar(t, s, "ana")));

// @mostrar
static int[] ArregloDeSufijos(string t)
{
    var s = Enumerable.Range(0, t.Length).ToArray();
    Array.Sort(s, (a, b) => string.CompareOrdinal(t, a, t, b, t.Length)); // posiciones, ordenadas por su sufijo
    return s;
}

static int[] Buscar(string t, int[] sufijos, string patron)
{
    int Primero(Func<int, bool> pasa) // búsqueda binaria: el primero que lo cumple
    {
        int izq = 0, der = sufijos.Length;
        while (izq < der)
        {
            int m = (izq + der) / 2;
            if (pasa(string.CompareOrdinal(t, sufijos[m], patron, 0, patron.Length))) der = m;
            else izq = m + 1;
        }
        return izq;
    }
    int desde = Primero(c => c >= 0), hasta = Primero(c => c > 0);
    return sufijos[desde..hasta].Order().ToArray(); // los que empiezan por el patrón están juntos
}
// @fin
