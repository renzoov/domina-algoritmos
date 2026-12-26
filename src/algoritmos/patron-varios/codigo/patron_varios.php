<?php

// @mostrar
class Nodo
{
    /** @var array<string, Nodo> letra => nodo */
    public array $hijos = [];
    public ?Nodo $atras = null;
    public array $acaban = [];
}

function sigue(Nodo $raiz, ?Nodo $n, string $c): Nodo // no sigue: al final más largo que sirva
{
    while ($n !== null && !isset($n->hijos[$c])) $n = $n->atras;
    return $n === null ? $raiz : $n->hijos[$c];
}

function buscar(string $texto, array $palabras): array
{
    $raiz = new Nodo();
    foreach ($palabras as $p) { // 1. un trie con todas
        $n = $raiz;
        foreach (str_split($p) as $c) $n = $n->hijos[$c] ??= new Nodo();
        $n->acaban[] = $p;
    }
    $cola = [$raiz]; // 2. los enlaces, por niveles
    for ($k = 0; $k < count($cola); $k++) {
        foreach ($cola[$k]->hijos as $c => $h) {
            $h->atras = sigue($raiz, $cola[$k]->atras, $c);
            array_push($h->acaban, ...$h->atras->acaban); // también acaban las de su enlace
            $cola[] = $h;
        }
    }
    $sale = [];
    $n = $raiz;
    foreach (str_split($texto) as $i => $c) { // 3. una sola pasada por el texto
        $n = sigue($raiz, $n, $c);
        foreach ($n->acaban as $p) $sale[] = $p . ' en ' . ($i - strlen($p) + 1);
    }
    return $sale;
}
// @fin

echo implode("\n", buscar('celar', ['el', 'la', 'cela', 'lar'])), "\n";
