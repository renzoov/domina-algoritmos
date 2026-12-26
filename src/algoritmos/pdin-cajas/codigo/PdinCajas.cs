Console.WriteLine(Cajas([(5, 4), (6, 4), (6, 7), (2, 3), (4, 8)]));

// @mostrar
static int Cajas((int Ancho, int Alto)[] medidas)
{
    var finales = new List<int>(); // finales[k]: el menor alto que cierra una fila de k + 1
    foreach (var (_, alto) in medidas.OrderBy(m => m.Ancho).ThenByDescending(m => m.Alto)) // ancho igual: la más alta, antes
    {
        int k = finales.BinarySearch(alto);
        if (k < 0) k = ~k; // no está: dónde iría
        if (k == finales.Count) finales.Add(alto); // alarga
        else finales[k] = alto; // mejora un final
    }
    return finales.Count;
}
// @fin
