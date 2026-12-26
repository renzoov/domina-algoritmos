var ultimo = new Nodo(6);
var tres = new Nodo(3, new Nodo(4, new Nodo(5, ultimo)));
ultimo.Sig = tres;
Console.WriteLine(Entrada(new Nodo(1, new Nodo(2, tres)))!.Valor);

// @mostrar
static Nodo? Entrada(Nodo inicio)
{
    Nodo? lento = inicio, rapido = inicio;
    while (rapido?.Sig != null)
    {
        lento = lento!.Sig;
        rapido = rapido.Sig.Sig;
        if (lento == rapido) // hay ciclo
        {
            Nodo? otro = inicio;
            while (otro != lento) (otro, lento) = (otro!.Sig, lento!.Sig); // los dos, de uno en uno
            return otro;
        }
    }
    return null;
}

class Nodo(int valor, Nodo? sig = null)
{
    public int Valor = valor;
    public Nodo? Sig = sig;
}
// @fin
