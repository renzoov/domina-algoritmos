var texto = Escribe(new Nodo(1, new Nodo(2), new Nodo(3, new Nodo(4), new Nodo(5))));
Console.WriteLine(texto);
Console.WriteLine(Escribe(Lee(new Queue<string>(texto.Split(' ')))));

// @mostrar
static string Escribe(Nodo? n) =>
    n == null ? "-" : $"{n.Valor} {Escribe(n.Izq)} {Escribe(n.Der)}"; // el hueco también se escribe

static Nodo? Lee(Queue<string> piezas)
{
    var x = piezas.Dequeue();
    return x == "-" ? null : new Nodo(int.Parse(x), Lee(piezas), Lee(piezas)); // primero la izquierda, después la derecha
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
