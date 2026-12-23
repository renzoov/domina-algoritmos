<?php

// @mostrar
$menores = new SplMinHeap();
$mayores = new SplMaxHeap();
foreach ([5, 2, 8, 1] as $x) {
    $menores->insert($x);
    $mayores->insert($x);
}

echo $menores->extract(), "\n";
echo $menores->extract(), "\n";
echo $mayores->extract(), "\n";
// @fin
