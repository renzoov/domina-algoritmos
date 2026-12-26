foreach (var t in new[] { "-42", "4-2", "-" }) Console.WriteLine(Acepta(t) ? "si" : "no");

// @mostrar
static Estado Sigue(Estado e, char c) => (e, c) switch // una letra, una flecha
{
    (_, >= '0' and <= '9') => Estado.Numero,
    (Estado.Inicio, '+' or '-') => Estado.Signo,
    _ => Estado.Mal, // no hay flecha: rechazado
};

static bool Acepta(string texto)
{
    var estado = Estado.Inicio;
    foreach (char c in texto)
    {
        estado = Sigue(estado, c);
        if (estado == Estado.Mal) return false;
    }
    return estado == Estado.Numero; // ¿acaba en un estado final?
}

enum Estado { Inicio, Signo, Numero, Mal }
// @fin
