<?php

// @mostrar
const CODIGO = ['a' => '0', 'n' => '10', 'b' => '11'];

class Nodo
{
    public ?string $letra = null; // solo en las hojas
    public array $ramas = [];
}

function escribe(string $texto): string
{
    return strtr($texto, CODIGO); // sin separadores
}

function lee(string $bits): string
{
    $raiz = new Nodo(); // el árbol sale de los códigos
    foreach (CODIGO as $letra => $codigo) {
        $n = $raiz;
        foreach (str_split($codigo) as $b) $n = $n->ramas[$b] ??= new Nodo();
        $n->letra = $letra;
    }
    $sale = '';
    $n = $raiz;
    foreach (str_split($bits) as $b) {
        $n = $n->ramas[$b]; // se baja una rama por bit
        if ($n->letra !== null) { // hoja: una letra, y vuelta a la raíz
            $sale .= $n->letra;
            $n = $raiz;
        }
    }
    return $sale;
}
// @fin

$bits = escribe('banana');
echo $bits, "\n";
echo lee($bits), "\n";
