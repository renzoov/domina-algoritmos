var a = new Nodo(1, new Nodo(2, new Nodo(3, new Nodo(2, new Nodo(1)))));
var b = new Nodo(1, new Nodo(2, new Nodo(3)));
Console.WriteLine((EsPalindromo(a) ? "si" : "no") + " " + (EsPalindromo(b) ? "si" : "no"));

// @mostrar
static bool EsPalindromo(Nodo? inicio)
{
    Nodo? lento = inicio, rapido = inicio, previo = null;
    while (rapido?.Sig != null) // 1. el nodo del medio
    {
        lento = lento!.Sig;
        rapido = rapido.Sig.Sig;
    }
    while (lento != null) // 2. la segunda mitad, al revés
    {
        var proximo = lento.Sig;
        lento.Sig = previo;
        previo = lento;
        lento = proximo;
    }
    for (; previo != null; previo = previo.Sig, inicio = inicio.Sig) // 3. se comparan las dos mitades
    {
        if (previo.Valor != inicio!.Valor) return false;
    }
    return true;
}

class Nodo(int valor, Nodo? sig = null)
{
    public int Valor = valor;
    public Nodo? Sig = sig;
}
// @fin
