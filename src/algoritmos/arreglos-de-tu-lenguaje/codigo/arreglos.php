<?php

// @mostrar
$lista = [5, 8, 2, 6];
$ultimo = $lista[count($lista) - 1];  // 6
$lista[] = 9;                         // 5 8 2 6 9
array_splice($lista, 1, 0, [7]);      // 5 7 8 2 6 9
array_splice($lista, 0, 1);           // 7 8 2 6 9
$tramo = array_slice($lista, 1, 3);   // 8 2 6
$copia = $lista;                      // en PHP, asignar ya copia
$copia[0] = 0;                        // $lista no cambia
// @fin
echo $ultimo, "\n";
foreach ([$tramo, $lista, $copia] as $x) echo implode(' ', $x), "\n";
