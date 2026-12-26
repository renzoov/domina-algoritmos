Console.WriteLine(string.Join(" ", Postorden(Construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7]))));

// @mostrar
static Nodo? Construye(int[] pre, int[] ino)
{
    var donde = ino.Index().ToDictionary(x => x.Item, x => x.Index); // dónde está cada uno en el inorden
    int k = 0;
    Nodo? Tramo(int desde, int hasta) // los que están entre desde y hasta, sin contarlo
    {
        if (desde == hasta) return null;
        int v = pre[k++]; // la siguiente del preorden es la raíz
        int corte = donde[v];
        return new Nodo(v, Tramo(desde, corte), Tramo(corte + 1, hasta));
    }
    return Tramo(0, ino.Length);
}

static List<int> Postorden(Nodo? n) => n == null ? [] : [.. Postorden(n.Izq), .. Postorden(n.Der), n.Valor];

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
