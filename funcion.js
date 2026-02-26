let carro={
    marca:'chevrolet',
    modelo:'spark',
    propietario:{
        nombre:'Jhajaira',
        edad:23
    }
}

function mostrarDatosCarro(carro){
    console.log(`Marca: ${carro.marca}
                Nombre del propietario: ${carro.propietario.nombre}`);
}

mostrarDatosCarro(carro);

/*
1.	¿Qué ocurre si la propiedad no existe?
Devuelve undefined.
Y si intentas acceder a algo dentro de esa propiedad, puede dar error
2.	¿Por qué es importante validar datos?
Para evitar errores, asegurar que la información sea correcta y que el programa no se rompa
*/
