using System.Text;

Console.WriteLine(Unir(["sol", "mar", "luz"], "-"));
Console.WriteLine(Unir(["pan"], "-"));
Console.WriteLine(Unir([], "-").Length);

// @mostrar
static string Unir(string[] palabras, string separador)
{
    var texto = new StringBuilder();
    for (int i = 0; i < palabras.Length; i++)
    {
        if (i > 0) texto.Append(separador);
        texto.Append(palabras[i]);
    }
    return texto.ToString();
}
// @fin
