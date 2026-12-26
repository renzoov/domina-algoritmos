<?php

// @mostrar
const FLECHAS = ['0a' => [0, 1], '0b' => [0], '1b' => [2]]; // con la a, del 0 salen dos

function avanza(array $estados, string $c): array // todos los sitios donde se puede estar
{
    $nuevos = [];
    foreach ($estados as $e) array_push($nuevos, ...(FLECHAS[$e . $c] ?? []));
    $nuevos = array_unique($nuevos);
    sort($nuevos);
    return $nuevos;
}

function acepta(string $texto): bool
{
    $estados = [0];
    foreach (str_split($texto) as $c) $estados = avanza($estados, $c);
    return in_array(2, $estados, true); // basta con que uno acepte
}

function determinista(): int // cada conjunto distinto será un estado
{
    $vistos = ['0' => true];
    $porVer = [[0]];
    while ($porVer) {
        $s = array_pop($porVer);
        foreach (['a', 'b'] as $c) {
            $t = avanza($s, $c);
            $clave = implode(',', $t);
            if (isset($vistos[$clave])) continue;
            $vistos[$clave] = true;
            $porVer[] = $t;
        }
    }
    return count($vistos);
}
// @fin

echo acepta('aab') ? 'si' : 'no', "\n";
echo acepta('aba') ? 'si' : 'no', "\n";
echo determinista(), "\n";
