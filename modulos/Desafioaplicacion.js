
// Valida si el número proporcionado es mayor que 1
function validarNumero(num) {
    return num > 1;
}
// Cuenta el número de divisores del número dado
function contarDivisores(num) {
    let contador = 0;
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            contador++;
        }
    }
    return contador;
}
// Determina si un número es primo basándose en el conteo de divisores
function esPrimo(num) {
    if (!validarNumero(num)) {
        return false;
    }
    return contarDivisores(num) === 2;
}
// Muestra el resultado de si el número es primo o no
function mostrarResultado(num) {
    if (esPrimo(num)) {
        console.log(`El número ${num} es primo.`);
    } else {
        console.log(`El número ${num} no es primo.`);
    }
}
// Exportar las funciones para modularización
export { validarNumero, contarDivisores, esPrimo, mostrarResultado };
