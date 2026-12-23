Nodo? raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
Console.WriteLine(string.Join(" ", PorNiveles(raiz)));

// @mostrar
static List<int> PorNiveles(Nodo? raiz)
{
    List<int> sale = [];
    Queue<Nodo?> cola = new([raiz]);
    while (cola.TryDequeue(out Nodo? n)) // el que lleva más tiempo
    {
        if (n == null) continue;
        sale.Add(n.Valor);
        cola.Enqueue(n.Izq);
        cola.Enqueue(n.Der);
    }
    return sale;
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
