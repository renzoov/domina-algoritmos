// @mostrar
var edades = new Dictionary<string, int> { ["ana"] = 31, ["beto"] = 25 };
edades["caro"] = 40;                           // agregar o cambiar
int ana = edades["ana"];                       // 31
int falta = edades.GetValueOrDefault("zoe");   // 0: no está
if (edades.ContainsKey("beto"))                // preguntar
{
    edades.Remove("beto");                     // quitar
}
int cuantos = edades.Count;                    // 2
int suma = 0;
foreach (var (nombre, edad) in edades)         // recorrer
{
    suma += edad;                              // 71
}
// @fin
Console.WriteLine(ana);
Console.WriteLine(falta);
Console.WriteLine(cuantos);
Console.WriteLine(suma);
