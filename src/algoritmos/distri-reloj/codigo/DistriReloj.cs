Console.WriteLine(string.Join(" ", Horas([("A", "algo", ""), ("A", "envia", "m1"), ("B", "algo", ""), ("B", "recibe", "m1"),
    ("C", "algo", ""), ("B", "envia", "m2"), ("C", "recibe", "m2")])));

// @mostrar
static List<int> Horas((string Maquina, string Que, string Mensaje)[] sucesos)
{
    var reloj = new Dictionary<string, int>();
    var enViaje = new Dictionary<string, int>();
    var sale = new List<int>();
    foreach (var (maquina, que, mensaje) in sucesos)
    {
        int antes = reloj.GetValueOrDefault(maquina);
        if (que == "recibe") antes = Math.Max(antes, enViaje[mensaje]); // nunca antes de que lo enviaran
        reloj[maquina] = antes + 1;
        if (que == "envia") enViaje[mensaje] = antes + 1; // la hora viaja con el mensaje
        sale.Add(antes + 1);
    }
    return sale;
}
// @fin
