Nodo a = new(7), b = new(3), c = new(9);
(a.Sig, b.Sig, a.Atajo, b.Atajo, c.Atajo) = (b, c, c, b, a);
var nueva = Copiar(a);
a.Valor = b.Valor = c.Valor = 0;
var sale = new List<string>();
for (var n = nueva; n != null; n = n.Sig) sale.Add($"{n.Valor}-{n.Atajo!.Valor}");
Console.WriteLine(string.Join(" ", sale));

// @mostrar
static Nodo? Copiar(Nodo? inicio)
{
    var copia = new Dictionary<Nodo, Nodo>(); // original → su copia
    for (var n = inicio; n != null; n = n.Sig) copia[n] = new Nodo(n.Valor); // 1. los nodos, sin flechas
    for (var n = inicio; n != null; n = n.Sig) // 2. las flechas, traducidas
    {
        copia[n].Sig = n.Sig == null ? null : copia[n.Sig];
        copia[n].Atajo = n.Atajo == null ? null : copia[n.Atajo];
    }
    return inicio == null ? null : copia[inicio];
}

class Nodo(int valor)
{
    public int Valor = valor;
    public Nodo? Sig, Atajo;
}
// @fin
