Nodo? raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), null)), new Nodo(10, null, new Nodo(14)));
Console.WriteLine(Cuenta(raiz));
Console.WriteLine(Altura(raiz));

// @mostrar
static int Cuenta(Nodo? n) => n == null ? 0 : 1 + Cuenta(n.Izq) + Cuenta(n.Der);

// El árbol vacío vale -1 para que una hoja valga 0
static int Altura(Nodo? n) => n == null ? -1 : 1 + Math.Max(Altura(n.Izq), Altura(n.Der));

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
