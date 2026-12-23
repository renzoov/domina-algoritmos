use std::collections::HashMap;

fn main() {
    // @mostrar
    let mut edades = HashMap::from([("ana", 31), ("beto", 25)]);
    edades.insert("caro", 40);                        // agregar o cambiar
    let ana = edades["ana"];                          // 31
    let falta = edades.get("zoe").copied().unwrap_or(0); // 0: no está
    if edades.contains_key("beto") {                  // preguntar
        edades.remove("beto");                        // quitar
    }
    let cuantos = edades.len();                       // 2
    let mut suma = 0;
    for (_nombre, edad) in &edades {                  // recorrer
        suma += edad;                                 // 71
    }
    // @fin
    println!("{ana}\n{falta}\n{cuantos}\n{suma}");
}
