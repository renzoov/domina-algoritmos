// @mostrar
List<int> numeros = [10, 9, 1, 25];
numeros.Sort((a, b) => b.CompareTo(a)); // no uses b - a

List<string> palabras = ["pera", "uva", "sandia", "melon"];
palabras.Sort((a, b) => a.Length.CompareTo(b.Length));
// @fin

Console.WriteLine(string.Join(" ", numeros));
Console.WriteLine(string.Join(" ", palabras));
