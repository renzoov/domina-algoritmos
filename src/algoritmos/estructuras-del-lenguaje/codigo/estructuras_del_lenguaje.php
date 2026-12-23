<?php

// @mostrar
// Lista: el arreglo de PHP, con llaves 0, 1, 2...
$lista = [5, 2, 9];
$lista[] = 4;
sort($lista);                          // 2 4 5 9

// Pila: un arreglo, por el final
$pila = [1, 2];
$cima = array_pop($pila);              // 2

// Cola: SplQueue
$cola = new SplQueue();
$cola->enqueue(1);
$cola->enqueue(2);
$primero = $cola->dequeue();           // 1

// Conjunto: las llaves de un arreglo
$conjunto = [];
foreach ([1, 2, 2, 3] as $n) $conjunto[$n] = true;
$distintos = count($conjunto);         // 3

// Mapa: el mismo arreglo, con textos como llaves
$mapa = [];
foreach (['sol', 'mar', 'sol'] as $palabra) {
    $mapa[$palabra] = ($mapa[$palabra] ?? 0) + 1;
}
$veces = $mapa['sol'];                 // 2
// @fin
echo implode(' ', $lista), "\n", $cima, "\n", $primero, "\n", $distintos, "\n", $veces, "\n";
