<?php

// @mostrar
function unir(array $palabras, string $separador): string
{
    $texto = '';
    foreach ($palabras as $i => $palabra) {
        if ($i > 0) $texto .= $separador;
        $texto .= $palabra;
    }
    return $texto;
}
// @fin

echo unir(['sol', 'mar', 'luz'], '-'), "\n";
echo unir(['pan'], '-'), "\n";
echo strlen(unir([], '-')), "\n";
