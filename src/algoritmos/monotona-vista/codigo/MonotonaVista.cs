Console.WriteLine(string.Join(" ", VenElMar([3, 5, 2, 4, 1])));

// @mostrar
static List<int> VenElMar(int[] alturas)
{
    var pila = new List<int>(); // posiciones, de más alto a más bajo
    for (int i = 0; i < alturas.Length; i++)
    {
        while (pila.Count > 0 && alturas[pila[^1]] <= alturas[i])
            pila.RemoveAt(pila.Count - 1); // el nuevo le tapa la vista para siempre
        pila.Add(i);
    }
    return pila;
}
// @fin
