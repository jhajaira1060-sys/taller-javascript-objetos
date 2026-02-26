let carro={
    marca:'Mazda',
    modelo:'CX-5',
    propietario:{
        nombre:'Jhajaira',
        edad:23
    }
}

const {marca, modelo} = carro;

console.log(marca);
console.log(modelo);

/*
1.	¿Qué pasa si el nombre de la variable no coincide con la propiedad?
No funciona y la variable queda undefined
2.	¿Es obligatorio usar el mismo nombre?
No, puedes cambiarlo usando alias con la sintaxis: const {propiedad: nuevoNombre} = objeto
*/