<?php

// @mostrar
function palindromo(string $s): int
{
    $n = strlen($s);
    $d = array_fill(0, $n, array_fill(0, $n, 0)); // $d[$i][$j]: el mejor entre i y j
    for ($i = $n - 1; $i >= 0; $i--) { // de abajo arriba: lo de dentro ya está
        $d[$i][$i] = 1;
        for ($j = $i + 1; $j < $n; $j++) {
            $d[$i][$j] = $s[$i] === $s[$j]
                ? $d[$i + 1][$j - 1] + 2 // los dos extremos sirven
                : max($d[$i + 1][$j], $d[$i][$j - 1]); // sobra uno
        }
    }
    return $d[0][$n - 1];
}
// @fin

echo palindromo('CARACOL'), "\n";
