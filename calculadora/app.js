let input1 = document.getElementById("input1");

function escribir(valor) {
    input1.value += valor;
    
    // el operador += permite concatenar
    //  el valor actual del input con el 
    // nuevo valor que se está escribiendo
}


function eliminar() {
    input1.value = input1.value.slice(0, -1);

    // el metodo slice() permite eliminar el
    //  último carácter del valor 
    // actual del input
}

function result() {
    let operacion = input1.value;
    let resultado = eval(operacion);
    input1.value = resultado;

// eval() interpreta la cadena de texto 
// como una expresión matemática y
//  devuelve el resultado
}

