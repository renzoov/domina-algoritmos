<?php

// @mostrar
class Nodo
{
    /** @var array<string, Nodo> letra => nodo */
    public array $hijos = [];
    public bool $fin = false; // ¿termina aquí una palabra?
}

class Trie
{
    private Nodo $raiz;

    public function __construct()
    {
        $this->raiz = new Nodo();
    }

    public function insertar(string $palabra): void
    {
        $n = $this->raiz;
        foreach (str_split($palabra) as $letra) {
            $n = $n->hijos[$letra] ??= new Nodo();
        }
        $n->fin = true;
    }

    public function esta(string $palabra): bool
    {
        $n = $this->raiz;
        foreach (str_split($palabra) as $letra) {
            $n = $n->hijos[$letra] ?? null;
            if ($n === null) return false; // no sigue ningún camino
        }
        return $n->fin; // ¿palabra o solo prefijo?
    }
}
// @fin

$t = new Trie();
$t->insertar('casa');
$t->insertar('caso');
$t->insertar('sol');
echo $t->esta('caso') ? 'si' : 'no', "\n";
echo $t->esta('cas') ? 'si' : 'no', "\n";
echo $t->esta('sola') ? 'si' : 'no', "\n";
