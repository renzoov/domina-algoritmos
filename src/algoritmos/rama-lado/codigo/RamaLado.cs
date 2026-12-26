Console.WriteLine(string.Join(" ", DesdeLaDerecha(new Nodo(1, new Nodo(2, null, new Nodo(5, new Nodo(6))), new Nodo(3)))));

// @mostrar
static List<int> DesdeLaDerecha(Nodo? raiz)
{
    var sale = new List<int>();
    var nivel = raiz == null ? new List<Nodo>() : [raiz];
    while (nivel.Count > 0)
    {
        sale.Add(nivel[^1].Valor); // el último del nivel tapa a los demás
        nivel = nivel.SelectMany(n => new[] { n.Izq, n.Der }).OfType<Nodo>().ToList();
    }
    return sale;
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
