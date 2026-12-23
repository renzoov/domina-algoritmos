Nodo? raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(9)), new Nodo(10, null, new Nodo(14)));
Console.WriteLine(SoloHijos(raiz) ? "si" : "no");
Console.WriteLine(Valido(raiz) ? "si" : "no");

// @mostrar
static bool SoloHijos(Nodo? n) // ¡mal!: solo mira a los hijos
{
    if (n == null) return true;
    if (n.Izq != null && n.Izq.Valor >= n.Valor) return false;
    if (n.Der != null && n.Der.Valor <= n.Valor) return false;
    return SoloHijos(n.Izq) && SoloHijos(n.Der);
}

static bool Valido(Nodo? n, long menor = long.MinValue, long mayor = long.MaxValue)
{
    if (n == null) return true;
    if (n.Valor <= menor || n.Valor >= mayor) return false;
    return Valido(n.Izq, menor, n.Valor) && Valido(n.Der, n.Valor, mayor);
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
