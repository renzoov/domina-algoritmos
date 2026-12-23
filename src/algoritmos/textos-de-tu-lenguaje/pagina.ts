// Lección 12.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con «sol,mar,luz»",
  salida: "11, mar, 4, SOL,MAR,LUZ, sol,rio,luz y luz-mar-sol",
  enPagina: {
    python: { llamada: "print(largo)\nprint(tramo)\nprint(donde)\nprint(grande)\nprint(nuevo)\nprint(unido)", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(largo);\nconsole.log(tramo);\nconsole.log(donde);\nconsole.log(grande);\nconsole.log(nuevo);\nconsole.log(unido);", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(largo);\nconsole.log(tramo);\nconsole.log(donde);\nconsole.log(grande);\nconsole.log(nuevo);\nconsole.log(unido);", funcion: '', plantilla: '' },
  },
  pruebas: [],
  libreria: {
    python: "Texto y bytes son tipos distintos: `str` y `bytes`. `len` cuenta puntos de código. Un índice negativo cuenta desde el final: `texto[-1]`. Para comparar usa `==`; `is` pregunta otra cosa.",
    javascript: "`length` e índices van en unidades de UTF-16: un emoji cuenta 2. `replace` con un texto solo cambia la primera aparición; `replaceAll`, todas. Se compara con `===`.",
    typescript: "Igual que en JavaScript. Escribe el tipo `string`, en minúscula; `String`, con mayúscula, es un objeto y casi nunca es lo que quieres.",
    java: "Compara siempre con `equals`: `==` pregunta si son el mismo objeto. `split` recibe una expresión regular, así que un punto se escribe `\\\\.`. Para construir por partes, `StringBuilder`.",
    csharp: "`==` compara el contenido. Para buscar y comparar, indica la regla: `StringComparison.Ordinal` compara números de carácter; sin ella, algunos métodos usan el idioma del equipo.",
    go: "Un `string` es una fila de bytes que no se puede cambiar. `texto[0]` es un byte; `for i, r := range texto` recorre runas, y `i` salta según lo que ocupa cada una.",
    rust: "`String` es dueño de su texto y puede crecer; `&str` es un préstamo de un trozo. No se puede escribir `texto[0]`: usa `chars()` o un tramo de bytes, que falla si corta un carácter.",
    php: "Las cadenas son bytes. Con tildes o emojis usa las funciones `mb_`. `.` une textos y `.=` agrega al final. Compara con `===`: con `==`, `'10' == '1e1'` es verdadero.",
  },
} satisfies Pagina;
