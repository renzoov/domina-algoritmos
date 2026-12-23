<?php

// @mostrar
class Nodo
{
    public array $hijos = [];
    public bool $fin = false;
}

class Trie
{
    private Nodo $raiz;

    public function __construct(array $palabras)
    {
        $this->raiz = new Nodo();
        foreach ($palabras as $palabra) {
            $n = $this->raiz;
            foreach (str_split($palabra) as $letra) {
                $n = $n->hijos[$letra] ??= new Nodo();
            }
            $n->fin = true;
        }
    }

    public function borrar(string $palabra): void
    {
        $this->quita($this->raiz, $palabra, 0);
    }

    // ¿ya no hace falta este nodo?
    private function quita(Nodo $n, string $palabra, int $i): bool
    {
        if ($i === strlen($palabra)) $n->fin = false;
        else {
            $h = $n->hijos[$palabra[$i]] ?? null;
            if ($h === null) return false; // la palabra no estaba
            if ($this->quita($h, $palabra, $i + 1)) unset($n->hijos[$palabra[$i]]);
        }
        return !$n->fin && !$n->hijos;
    }

    public function nodos(): int // sin contar la raíz
    {
        return $this->cuenta($this->raiz);
    }

    private function cuenta(Nodo $n): int
    {
        $c = 0;
        foreach ($n->hijos as $h) $c += 1 + $this->cuenta($h);
        return $c;
    }
}
// @fin

$t = new Trie(['sol', 'sola']);
echo $t->nodos(), "\n";
$t->borrar('sola');
echo $t->nodos(), "\n";
$t->borrar('sol');
echo $t->nodos(), "\n";
