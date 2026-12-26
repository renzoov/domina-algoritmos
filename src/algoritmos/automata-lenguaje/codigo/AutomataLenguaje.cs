using System.Text.RegularExpressions;

var t = "del 2026-12-25 al 2027-01-06";
Console.WriteLine(string.Join(" ", Fechas(t)));
Console.WriteLine(DarLaVuelta(t));

// @mostrar
static Regex Fecha() => new(@"([0-9]{4})-([0-9]{2})-([0-9]{2})", RegexOptions.NonBacktracking); // tiempo O(n)

static IEnumerable<string> Fechas(string texto) => Fecha().Matches(texto).Select(m => m.Value);

static string DarLaVuelta(string texto) => Fecha().Replace(texto, "$3/$2/$1"); // cada paréntesis, por su número
// @fin
