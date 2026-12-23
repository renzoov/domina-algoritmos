Nodo? lista = null;
foreach (int x in new[] { 2, 3, 1, 4 }) lista = new Nodo(x, lista);
List<int> sale = [];
for (Nodo? n = Ordenar(lista); n != null; n = n.Sig) sale.Add(n.Valor);
Console.WriteLine(string.Join(" ", sale));

// @mostrar
static Nodo? Ordenar(Nodo? cabeza)
{
    if (cabeza?.Sig == null) return cabeza;
    Nodo lento = cabeza;
    Nodo? rapido = cabeza.Sig;
    while (rapido?.Sig != null)
    {
        lento = lento.Sig!;
        rapido = rapido.Sig.Sig;
    }
    Nodo? b = lento.Sig;
    lento.Sig = null; // se corta en dos
    return Mezclar(Ordenar(cabeza), Ordenar(b));
}

static Nodo? Mezclar(Nodo? a, Nodo? b)
{
    Nodo centinela = new(0, null), fin = centinela;
    while (a != null && b != null)
    {
        if (a.Valor <= b.Valor) { fin.Sig = a; a = a.Sig; }
        else { fin.Sig = b; b = b.Sig; }
        fin = fin.Sig;
    }
    fin.Sig = a ?? b; // el resto se engancha entero
    return centinela.Sig;
}

class Nodo(int valor, Nodo? sig)
{
    public int Valor = valor;
    public Nodo? Sig = sig;
}
// @fin
