int[] xs = [2, -1, -4, 3, -2, -5, 4];
Console.WriteLine(Saltos(xs, 3));

// @mostrar
static int Saltos(int[] premios, int k)
{
    var d = new int[premios.Length]; // d[i]: lo mejor al llegar a i
    var cola = new LinkedList<int>(); // posiciones, de mejor a peor
    for (int i = 0; i < premios.Length; i++)
    {
        if (cola.Count > 0 && cola.First!.Value < i - k) cola.RemoveFirst(); // se quedó demasiado atrás
        d[i] = premios[i] + (cola.Count > 0 ? d[cola.First!.Value] : 0);
        while (cola.Count > 0 && d[cola.Last!.Value] <= d[i]) cola.RemoveLast(); // nunca volverá a ganar
        cola.AddLast(i);
    }
    return d[^1];
}
// @fin
