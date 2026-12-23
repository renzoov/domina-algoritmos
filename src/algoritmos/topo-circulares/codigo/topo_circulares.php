<?php

// @mostrar
function ciclo(array $red): array
{
    [$enMarcha, $terminados] = [[], []]; // enMarcha es el camino actual
    $baja = function (int $nodo) use (&$baja, &$enMarcha, &$terminados, $red): array {
        $enMarcha[] = $nodo;
        foreach ($red[$nodo] as $v) {
            $donde = array_search($v, $enMarcha, true);
            if ($donde !== false) return array_slice($enMarcha, $donde); // el ciclo: desde v hasta aquí
            if (isset($terminados[$v])) continue;
            if ($c = $baja($v)) return $c;
        }
        array_pop($enMarcha);
        $terminados[$nodo] = true;
        return [];
    };
    foreach (array_keys($red) as $n) {
        if (!isset($terminados[$n]) && ($c = $baja($n))) return $c;
    }
    return []; // no hay ninguno
}
// @fin

$g = [[2], [2, 3], [4], [2], [3, 5], []];
echo implode(' ', ciclo($g)), "\n";
