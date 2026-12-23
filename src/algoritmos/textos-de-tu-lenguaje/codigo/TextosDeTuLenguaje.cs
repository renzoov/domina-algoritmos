// @mostrar
string texto = "sol,mar,luz";
int largo = texto.Length;                       // 11
string tramo = texto.Substring(4, 3);           // mar: desde 4, 3 letras
int donde = texto.IndexOf("mar", StringComparison.Ordinal); // 4; -1 si no está
string grande = texto.ToUpperInvariant();       // SOL,MAR,LUZ
string nuevo = texto.Replace("mar", "rio");     // sol,rio,luz
string[] partes = texto.Split(',');             // sol / mar / luz
string unido = string.Join('-', Enumerable.Reverse(partes)); // luz-mar-sol
// @fin
Console.WriteLine(largo);
Console.WriteLine(tramo);
Console.WriteLine(donde);
Console.WriteLine(grande);
Console.WriteLine(nuevo);
Console.WriteLine(unido);
