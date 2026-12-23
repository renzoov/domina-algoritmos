using System.Text;

// @mostrar
string texto = "año👍";
int largo = texto.Length;                         // 5: unidades de UTF-16
Rune[] puntos = texto.EnumerateRunes().ToArray();
byte[] datos = Encoding.UTF8.GetBytes(texto);
// @fin
Console.WriteLine($"{puntos.Length} {datos.Length}");
Console.WriteLine(string.Join(' ', puntos.Select(p => p.Value)));
