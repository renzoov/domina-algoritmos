var s = new SkipList();
s.Insertar(19);
s.Insertar(3);
s.Insertar(26);
s.Insertar(7);
s.Insertar(12);
Console.WriteLine(s.Esta(19) ? "si" : "no");
Console.WriteLine(s.Esta(20) ? "si" : "no");
Console.WriteLine(string.Join(" ", s.Valores()));

// @mostrar
class SkipList
{
    const int Niveles = 16;

    class Nodo(int valor, int alto)
    {
        public int Valor = valor;
        public Nodo?[] Sig = new Nodo?[alto]; // el siguiente en cada nivel
    }

    readonly Nodo cabeza = new(0, Niveles);

    Nodo[] Anteriores(int x) // el último menor que x, por nivel
    {
        var ant = new Nodo[Niveles];
        Nodo n = cabeza;
        for (int k = Niveles - 1; k >= 0; k--)
        {
            while (n.Sig[k] is Nodo s && s.Valor < x) n = s;
            ant[k] = n; // y se baja un nivel
        }
        return ant;
    }

    public void Insertar(int x)
    {
        Nodo[] ant = Anteriores(x);
        int alto = 1;
        while (alto < Niveles && Random.Shared.Next(2) == 0) alto++; // una moneda
        Nodo nuevo = new(x, alto);
        for (int k = 0; k < alto; k++)
        {
            nuevo.Sig[k] = ant[k].Sig[k];
            ant[k].Sig[k] = nuevo;
        }
    }

    public bool Esta(int x) => Anteriores(x)[0].Sig[0]?.Valor == x;

    public List<int> Valores() // el nivel 0 los tiene todos
    {
        List<int> r = [];
        for (Nodo? n = cabeza.Sig[0]; n != null; n = n.Sig[0]) r.Add(n.Valor);
        return r;
    }
}
// @fin
