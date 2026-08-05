let input1 = document.getElementById("input1");

function escribir(valor) {
    input1.value += valor;
}

function eliminar() {
    input1.value = input1.value.slice(0, -1);
}

function result() {
    let operacion = input1.value;
    let resultado = eval(operacion);
    input1.value = resultado;
}

