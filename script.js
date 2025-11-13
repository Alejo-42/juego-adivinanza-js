// Primero se obtiene un numero al azar del 1 al 100
let numeroAlAzar = Math.floor(Math.random() * 100) + 1
// Se declaran las variables a usar
let numeroEntrada = document.getElementById('numeroEntrada')
let mensaje = document.getElementById('mensaje')
let intento = document.getElementById('intento')
let intentos = 0

// Funcion que se ejecuta al dar clic en el boton

function chequearResultado() {
    // Por cada clic es un intento
    intentos++
    intento.textContent = intentos
    // Se obtiene el numero que se ingreso en la entrada
    let numeroIngresado = parseInt(numeroEntrada.value)
    // Si el numero es menor a 1 o mayor a 100 o no es un numero no se ejecuta nada
    if (numeroIngresado < 1 || numeroIngresado > 100 || isNaN(numeroIngresado)) {
        mensaje.textContent = 'Por favor introduce un numero valido entre 1 y 100'
        mensaje.style.color = 'black'
        return
    }
    // Si el numero ingresar coincide con el numero del sistema, ganas!
    if (numeroIngresado == numeroAlAzar) {
        mensaje.textContent = '¡Felicidades! ¡Haz adivinado el numero :D!'
        mensaje.style.color = 'green'
        numeroEntrada.disabled = true
        // Si el numero ingresado es muy alto aparecera un mensaje indicandolo
    } else if(numeroIngresado < numeroAlAzar){
        mensaje.textContent = '¡Mas alto! El numero es mayor al que dijiste'
        mensaje.style.color = 'red'
    } else {
        // Si el numero ingresado es muy bajo aparecera un mensaje indicandolo
        mensaje.textContent = '¡Mas bajo! El numero es menor al que dijiste'
        mensaje.style.color = 'red'
    }
}