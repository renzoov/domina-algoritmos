var lista = new Nodo(7, new Nodo(3, new Nodo(9, new Nodo(5))));
for (Nodo? n = Invertir(lista); n != null; n = n.Siguiente) Console.WriteLine(n.Valor);

// @mostrar
static Nodo? Invertir(Nodo? inicio)
{
    Nodo? previo = null;
    Nodo? nodo = inicio;
    while (nodo != null)
    {
        Nodo? proximo = nodo.Siguiente;
        nodo.Siguiente = previo;
        previo = nodo;
        nodo = proximo;
    }
    return previo;
}
// @fin

class Nodo(int valor, Nodo? siguiente = null)
{
    public int Valor = valor;
    public Nodo? Siguiente = siguiente;
}
