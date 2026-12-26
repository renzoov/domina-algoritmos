<?php

// @mostrar
function compila(string $posfija): array
{
    $es = []; // cada estado: su letra y hasta dos salidas
    $pila = [];
    $nuevo = function (string $letra = '-') use (&$es): int {
        $es[] = ['letra' => $letra, 'a' => '-', 'b' => '-'];
        return count($es) - 1;
    };
    foreach (str_split($posfija) as $c) {
        if ($c === '.') { // una detrás de otra
            [$y, $x] = [array_pop($pila), array_pop($pila)];
            $es[$x[1]]['a'] = $y[0];
            $pila[] = [$x[0], $y[1]];
        } elseif ($c === '|') { // una u otra
            [$y, $x] = [array_pop($pila), array_pop($pila)];
            [$i, $f] = [$nuevo(), $nuevo()];
            $es[$i]['a'] = $x[0];
            $es[$i]['b'] = $y[0];
            $es[$x[1]]['a'] = $es[$y[1]]['a'] = $f;
            $pila[] = [$i, $f];
        } elseif ($c === '*') { // cero o más veces
            $x = array_pop($pila);
            [$i, $f] = [$nuevo(), $nuevo()];
            $es[$i]['a'] = $x[0];
            $es[$i]['b'] = $f;
            $es[$x[1]]['a'] = $i; // la vuelta
            $pila[] = [$i, $f];
        } else { // una letra
            [$i, $f] = [$nuevo($c), $nuevo()];
            $es[$i]['a'] = $f;
            $pila[] = [$i, $f];
        }
    }
    return $es;
}
// @fin

foreach (compila('ab|*c.') as $i => $e) echo "$i {$e['letra']} {$e['a']} {$e['b']}\n";
