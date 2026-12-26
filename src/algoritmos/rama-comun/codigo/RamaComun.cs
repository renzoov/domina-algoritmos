var raiz = new Nodo(3, new Nodo(5, new Nodo(6), new Nodo(2, new Nodo(7), new Nodo(4))), new Nodo(1, new Nodo(0), new Nodo(8)));
Console.WriteLine($"{Comun(raiz, 7, 6)!.Valor} {Comun(raiz, 5, 4)!.Valor} {Comun(raiz, 7, 8)!.Valor}");

// @mostrar
static Nodo? Comun(Nodo? n, int a, int b)
{
    if (n == null || n.Valor == a || n.Valor == b) return n; // nada, o uno de los dos
    Nodo? izq = Comun(n.Izq, a, b), der = Comun(n.Der, a, b);
    if (izq != null && der != null) return n; // uno por cada lado: es este
    return izq ?? der; // lo que haya encontrado un lado
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
