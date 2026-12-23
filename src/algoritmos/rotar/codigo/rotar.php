<?php

// @mostrar
function rotar(array &$lista, int $k): void
{
    $n = count($lista);
    if ($n === 0) return;
    $k = $k % $n;
    if ($k === 0) return;
    invertir($lista, 0, $n - 1);
    invertir($lista, 0, $k - 1);
    invertir($lista, $k, $n - 1);
}

function invertir(array &$lista, int $desde, int $hasta): void
{
    while ($desde < $hasta) {
        [$lista[$desde], $lista[$hasta]] = [$lista[$hasta], $lista[$desde]];
        $desde++;
        $hasta--;
    }
}
// @fin

// Cada línea trae cuántos lugares se rota y, después, la lista
while (($linea = fgets(STDIN)) !== false) {
    $lista = array_map('intval', preg_split('/\s+/', trim($linea)));
    $k = array_shift($lista);
    rotar($lista, $k);
    echo implode(' ', $lista), "\n";
}
