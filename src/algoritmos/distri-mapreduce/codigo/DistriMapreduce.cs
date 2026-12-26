foreach (var (palabra, veces) in Cuenta(["sol mar sol", "mar luz", "rio sol mar"], 2).OrderBy(p => p.Clave))
    Console.WriteLine($"{palabra} {veces}");

// @mostrar
static IEnumerable<(string Clave, int Valor)> Mapea(string texto) => // una máquina, un texto
    texto.Split(' ').Select(palabra => (palabra, 1));

static Dictionary<string, List<int>>[] Reparte(IEnumerable<(string, int)> parejas, int maquinas)
{
    var cajas = Enumerable.Range(0, maquinas).Select(_ => new Dictionary<string, List<int>>()).ToArray();
    foreach (var (clave, valor) in parejas)
    {
        var caja = cajas[clave.Sum(c => c) % maquinas]; // la misma palabra, a la misma máquina
        if (!caja.ContainsKey(clave)) caja[clave] = [];
        caja[clave].Add(valor);
    }
    return cajas;
}

static (string Clave, int Valor) Reduce(string clave, List<int> valores) => (clave, valores.Sum()); // una palabra

static IEnumerable<(string Clave, int Valor)> Cuenta(string[] textos, int maquinas) =>
    Reparte(textos.SelectMany(Mapea), maquinas).SelectMany(caja => caja.Select(e => Reduce(e.Key, e.Value)));
// @fin
