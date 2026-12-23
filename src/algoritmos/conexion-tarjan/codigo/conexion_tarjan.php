<?php

// @mostrar
function grupos(array $red): array
{
    $n = count($red);
    $entra = $bajo = array_fill(0, $n, 0);
    $grupo = array_fill(0, $n, -1);
    [$pila, $reloj, $k] = [[], 0, 0];
    $baja = function (int $x) use (&$baja, &$entra, &$bajo, &$grupo, &$pila, &$reloj, &$k, $red): void {
        $entra[$x] = $bajo[$x] = ++$reloj;
        $pila[] = $x;
        foreach ($red[$x] as $v) {
            if (!$entra[$v]) { // nuevo: se baja a él
                $baja($v);
                $bajo[$x] = min($bajo[$x], $bajo[$v]);
            } elseif ($grupo[$v] === -1) { // sigue en la pila: se puede volver a él
                $bajo[$x] = min($bajo[$x], $entra[$v]);
            }
        }
        if ($bajo[$x] === $entra[$x]) { // x es el principio de un grupo
            while ($grupo[$x] === -1) $grupo[array_pop($pila)] = $k;
            $k++;
        }
    };
    for ($x = 0; $x < $n; $x++) if (!$entra[$x]) $baja($x);
    return $grupo;
}
// @fin

$g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
echo implode(' ', grupos($g)), "\n";
