Nodo? raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
Console.WriteLine(Esta(raiz, 7) ? "si" : "no");
Console.WriteLine(Esta(raiz, 5) ? "si" : "no");
Console.WriteLine(EstaRecursivo(raiz, 7) ? "si" : "no");
Console.WriteLine(EstaRecursivo(raiz, 5) ? "si" : "no");

// @mostrar
static bool Esta(Nodo? n, int x)
{
    while (n != null)
    {
        if (x == n.Valor) return true;
        n = x < n.Valor ? n.Izq : n.Der;
    }
    return false; // se acabó el camino
}

static bool EstaRecursivo(Nodo? n, int x)
{
    if (n == null) return false;
    if (x == n.Valor) return true;
    return EstaRecursivo(x < n.Valor ? n.Izq : n.Der, x);
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
