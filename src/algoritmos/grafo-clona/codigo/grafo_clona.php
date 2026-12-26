<?php

// @mostrar
class Nodo
{
    public array $vecinos = [];
    public function __construct(public int $valor) {}
}

function clonar(Nodo $inicio): Nodo
{
    $copia = new SplObjectStorage(); // original → su copia
    $copia[$inicio] = new Nodo($inicio->valor);
    $pendientes = [$inicio];
    while ($pendientes) {
        $n = array_pop($pendientes);
        foreach ($n->vecinos as $v) {
            if (!isset($copia[$v])) { // primera vez que se ve
                $copia[$v] = new Nodo($v->valor);
                $pendientes[] = $v;
            }
            $copia[$n]->vecinos[] = $copia[$v]; // siempre se une con la copia
        }
    }
    return $copia[$inicio];
}
// @fin

$nodos = array_map(fn($v) => new Nodo($v), [1, 2, 3, 4]);
foreach ([[1, 3], [0, 2], [1, 3], [0, 2]] as $i => $vs) foreach ($vs as $v) $nodos[$i]->vecinos[] = $nodos[$v];
$uno = clonar($nodos[0]);
foreach ($nodos as $n) $n->vecinos = [];
[$dos, $cuatro] = $uno->vecinos;
echo implode(' ', array_map(fn($n) => "$n->valor:" . implode(',', array_column($n->vecinos, 'valor')), [$uno, $dos, $dos->vecinos[1], $cuatro])), "\n";
