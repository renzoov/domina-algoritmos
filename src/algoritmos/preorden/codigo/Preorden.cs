Nodo? raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
Console.WriteLine(string.Join(" ", Preorden(raiz)));
Console.WriteLine(string.Join(" ", ConPila(raiz)));

// @mostrar
static List<int> Preorden(Nodo? raiz)
{
    List<int> sale = [];
    void Visita(Nodo? n)
    {
        if (n == null) return;
        sale.Add(n.Valor); // primero el nodo
        Visita(n.Izq);
        Visita(n.Der);
    }
    Visita(raiz);
    return sale;
}

static List<int> ConPila(Nodo? raiz)
{
    List<int> sale = [];
    Stack<Nodo?> pila = new([raiz]);
    while (pila.TryPop(out Nodo? n))
    {
        if (n == null) continue;
        sale.Add(n.Valor);
        pila.Push(n.Der); // la derecha entra antes...
        pila.Push(n.Izq); // ...para que la izquierda salga antes
    }
    return sale;
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
