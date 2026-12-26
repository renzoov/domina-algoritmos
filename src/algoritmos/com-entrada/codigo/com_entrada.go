package main

import (
	"bufio"
	"fmt"
	"io"
	"os"
	"strings"
)

// @mostrar
func resuelve(entra io.Reader, escribe io.Writer) {
	lee := bufio.NewReader(entra)       // sin este búfer, Fscan es lentísimo
	sale := bufio.NewWriter(escribe)
	defer sale.Flush()                  // se escribe todo al final
	var casos, n, x int
	for fmt.Fscan(lee, &casos); casos > 0; casos-- {
		fmt.Fscan(lee, &n)
		menor, mayor := 1<<62, -1<<62
		for ; n > 0; n-- {
			fmt.Fscan(lee, &x)
			menor, mayor = min(menor, x), max(mayor, x)
		}
		fmt.Fprintln(sale, mayor-menor)
	}
}
// @fin

func main() {
	// En el concurso: resuelve(os.Stdin, os.Stdout)
	resuelve(strings.NewReader("2\n3\n4 9 2\n5\n1 1 1 5 1\n"), os.Stdout)
}
