<?php

// @mostrar
class Nodo
{
    /** @var array<string, Nodo> letra => nodo */
    public array $hijos = [];
    public int $veces = 0; // cuántos sufijos pasan por aquí
}

function trieDeSufijos(string $t): array
{
    $raiz = new Nodo();
    $distintos = 0;
    for ($i = 0; $i < strlen($t); $i++) { // cada sufijo, como una palabra
        $n = $raiz;
        foreach (str_split(substr($t, $i)) as $c) {
            if (!isset($n->hijos[$c])) {
                $n->hijos[$c] = new Nodo();
                $distintos++; // un trozo que no había salido
            }
            $n = $n->hijos[$c];
            $n->veces++;
        }
    }
    return [$raiz, $distintos];
}

function cuantasVeces(Nodo $raiz, string $patron): int
{
    $n = $raiz;
    foreach (str_split($patron) as $c) {
        $n = $n->hijos[$c] ?? null;
        if ($n === null) return 0;
    }
    return $n->veces;
}
// @fin

[$raiz, $distintos] = trieDeSufijos('banana');
echo cuantasVeces($raiz, 'ana'), "\n";
echo cuantasVeces($raiz, 'nab'), "\n";
echo $distintos, "\n";
