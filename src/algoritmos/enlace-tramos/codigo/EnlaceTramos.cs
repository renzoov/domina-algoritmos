Nodo? lista = null;
for (int x = 8; x > 0; x--) lista = new Nodo(x, lista);
var sale = new List<int>();
for (var n = PorTramos(lista, 3); n != null; n = n.Sig) sale.Add(n.Valor);
Console.WriteLine(string.Join(" ", sale));

// @mostrar
static Nodo? PorTramos(Nodo? inicio, int k)
{
    var centinela = new Nodo(0, inicio);
    var antes = centinela;
    while (true)
    {
        var fin = antes;
        for (int i = 0; i < k; i++) // ¿quedan k nodos?
        {
            if (fin.Sig == null) return centinela.Sig; // no: el resto se queda igual
            fin = fin.Sig;
        }
        Nodo primero = antes.Sig!;
        Nodo? previo = fin.Sig, nodo = primero;
        for (int i = 0; i < k; i++) // el primero acabará señalando al resto
        {
            var proximo = nodo!.Sig;
            nodo.Sig = previo;
            previo = nodo;
            nodo = proximo;
        }
        antes.Sig = previo; // se engancha el tramo girado
        antes = primero; // que ahora es el último
    }
}

class Nodo(int valor, Nodo? sig = null)
{
    public int Valor = valor;
    public Nodo? Sig = sig;
}
// @fin
