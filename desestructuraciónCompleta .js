let libro = {
  titulo: "el principito",
  autor: {
    nombre: "Antoine de Saint-Exupéry",
    edad: 44
  },
  editorial: {
    nombreEditorial: "Reynal & Hitchcock",
    pais: "Estados Unidos"
  }
};

function mostrarLibro({titulo,autor: { nombre, edad },editorial: { nombreEditorial, pais }
}) {
  return `El libro "${titulo}" fue escrito por ${nombre} (${edad} años) y publicado por ${nombreEditorial} en ${pais}.`;
}

let librito = mostrarLibro(libro);
console.log(librito);

/*
1. ¿Qué tan recomendable es hacer desestructuración muy larga?
No es muy recomendable porque puede hacer el código difícil de leer.

2. ¿Cuándo es mejor dividir la desestructuración?
Cuando el objeto es muy grande o tiene muchos niveles internos.

3. ¿Qué errores comunes se pueden cometer?
Que alguna propiedad no exista y genere undefined o error al desestructurar.
*/