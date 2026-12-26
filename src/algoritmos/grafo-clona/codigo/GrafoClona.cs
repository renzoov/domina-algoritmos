var nodos = new[] { 1, 2, 3, 4 }.Select(v => new Nodo(v)).ToArray();
for (int i = 0; i < 4; i++)
    foreach (int v in i % 2 == 0 ? new[] { 1, 3 } : [0, 2]) nodos[i].Vecinos.Add(nodos[v]);
var uno = Clonar(nodos[0]);
foreach (var n in nodos) n.Vecinos.Clear();
Nodo dos = uno.Vecinos[0], cuatro = uno.Vecinos[1];
Console.WriteLine(string.Join(" ", new[] { uno, dos, dos.Vecinos[1], cuatro }
    .Select(n => $"{n.Valor}:{string.Join(",", n.Vecinos.Select(v => v.Valor))}")));

// @mostrar
static Nodo Clonar(Nodo inicio)
{
    var copia = new Dictionary<Nodo, Nodo> { [inicio] = new Nodo(inicio.Valor) }; // original → su copia
    var pendientes = new Stack<Nodo>([inicio]);
    while (pendientes.TryPop(out var n))
    {
        foreach (var v in n.Vecinos)
        {
            if (copia.TryAdd(v, new Nodo(v.Valor))) pendientes.Push(v); // primera vez que se ve
            copia[n].Vecinos.Add(copia[v]); // siempre se une con la copia
        }
    }
    return copia[inicio];
}

class Nodo(int valor)
{
    public int Valor = valor;
    public List<Nodo> Vecinos = [];
}
// @fin
