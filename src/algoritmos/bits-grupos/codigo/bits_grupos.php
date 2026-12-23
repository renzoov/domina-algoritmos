<?php

// @mostrar
function grupos(array $cosas): array
{
    $todos = [];
    for ($g = 0; $g < 1 << count($cosas); $g++) { // de 0 a 2^n - 1
        $dentro = array_filter($cosas, fn($k) => $g >> $k & 1, ARRAY_FILTER_USE_KEY);
        $todos[] = implode('+', $dentro) ?: 'nada';
    }
    return $todos;
}
// @fin

$xs = ['pan', 'uva', 'sal'];
echo implode(' ', grupos($xs)), "\n";
