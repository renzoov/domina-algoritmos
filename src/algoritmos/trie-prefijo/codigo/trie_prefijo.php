<?php

// @mostrar
class Nodo
{
    public array $hijos = [];
    public int $pasan = 0; // cuántas palabras pasan por aquí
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
        $n->pasan++;
        foreach (str_split($palabra) as $letra) {
            $n = $n->hijos[$letra] ??= new Nodo();
            $n->pasan++;
        }
    }

    public function cuantas(string $prefijo): int
    {
        $n = $this->raiz;
        foreach (str_split($prefijo) as $letra) {
            $n = $n->hijos[$letra] ?? null;
            if ($n === null) return 0;
        }
        return $n->pasan; // no hace falta mirar más abajo
    }
}
// @fin

$t = new Trie();
$t->insertar('casa');
$t->insertar('caso');
$t->insertar('cama');
$t->insertar('sol');
echo $t->cuantas('ca'), "\n";
echo $t->cuantas('cas'), "\n";
echo $t->cuantas('mi'), "\n";
