var editor = new Editor();
editor.Escribir("sol");
editor.Escribir(" y mar");
editor.Deshacer();
Console.WriteLine(editor.Texto);
editor.Rehacer();
Console.WriteLine(editor.Texto);
editor.Deshacer();
editor.Escribir(" y luz");
editor.Rehacer();
Console.WriteLine(editor.Texto);

// @mostrar
class Editor
{
    public string Texto { get; private set; } = "";
    private readonly Stack<string> anteriores = new();
    private readonly Stack<string> siguientes = new();

    public void Escribir(string algo)
    {
        anteriores.Push(Texto);
        siguientes.Clear();
        Texto += algo;
    }

    public void Deshacer()
    {
        if (anteriores.Count == 0) return;
        siguientes.Push(Texto);
        Texto = anteriores.Pop();
    }

    public void Rehacer()
    {
        if (siguientes.Count == 0) return;
        anteriores.Push(Texto);
        Texto = siguientes.Pop();
    }
}
// @fin
