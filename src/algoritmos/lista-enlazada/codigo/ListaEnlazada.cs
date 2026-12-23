var lista = new Lista();
foreach (int n in new[] { 9, 3, 7 }) lista.AgregarAlPrincipio(n);
Console.WriteLine(string.Join(' ', lista.Valores()));
Console.WriteLine($"{lista.Posicion(9)} {lista.Posicion(4)}");

// @mostrar
class Nodo(int valor, Nodo? siguiente)
{
    public int Valor = valor;
    public Nodo? Siguiente = siguiente;
}

class Lista
{
    private Nodo? inicio;

    public void AgregarAlPrincipio(int valor) => inicio = new Nodo(valor, inicio);

    public int Posicion(int valor)
    {
        int i = 0;
        for (Nodo? nodo = inicio; nodo != null; nodo = nodo.Siguiente)
        {
            if (nodo.Valor == valor) return i;
            i++;
        }
        return -1;
    }

    public List<int> Valores()
    {
        List<int> vistos = [];
        for (Nodo? nodo = inicio; nodo != null; nodo = nodo.Siguiente)
        {
            vistos.Add(nodo.Valor);
        }
        return vistos;
    }
}
// @fin
