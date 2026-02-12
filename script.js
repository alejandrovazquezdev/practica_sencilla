/* ================================================
   JAVASCRIPT BÁSICO CON COMENTARIOS EXPLICATIVOS
   ================================================ */

// Comentario de una línea con //

/* 
   Comentario de múltiples líneas
   Se usa cuando necesitas explicar algo más largo
*/

// ========== VARIABLES ==========
// Las variables se usan para almacenar valores

// var - antiguo, NO se recomienda usar (evitar)
// let - recomendado, scope local (en bloques)
// const - recomendado, constante (no cambia)

const miNombre = "JavaScript"; // String (texto)
const numero = 42; // Number (número)
const esVerdad = true; // Boolean (true o false)
let lista = [1, 2, 3, 4, 5]; // Array (lista de elementos)

// ========== FUNCIONES ==========
// Una función es un bloque de código reutilizable

// Función básica
function saludar() {
    // Obtener el valor del input por su id
    const input = document.getElementById("miInput");
    const nombre = input.value; // .value obtiene lo que escribió el usuario
    
    // Validar si el campo está vacío
    if (nombre === "") {
        alert("¡Por favor escribe tu nombre!");
        return; // Salir de la función
    }
    
    // Crear un mensaje
    const mensaje = `¡Hola ${nombre}! Bienvenido a JavaScript`;
    
    // Obtener el elemento donde mostrar el resultado
    const resultado = document.getElementById("resultado");
    
    // Cambiar el contenido HTML del elemento
    resultado.innerHTML = mensaje;
    
    // Agregar una clase CSS al elemento
    resultado.classList.add("destacado");
    
    // Limpiar el input
    input.value = "";
}

// Función flecha (forma moderna de escribir funciones)
const sumar = (a, b) => {
    return a + b;
};

// Función con parámetros por defecto
function multiplicar(a, b = 2) {
    return a * b;
}

// ========== OBJETO ==========
// Un objeto agrupa datos y funciones relacionadas

const persona = {
    // Propiedades (atributos)
    nombre: "Juan",
    edad: 25,
    ciudad: "Madrid",
    
    // Métodos (funciones dentro del objeto)
    saludar: function() {
        return `Hola, soy ${this.nombre}`; // this se refiere al objeto
    }
};

// ========== ARRAYS - MÉTODOS ÚTILES ==========
const numeros = [1, 2, 3, 4, 5];

// .map() - transforma cada elemento
const numerosDobles = numeros.map(num => num * 2);
console.log("Doblar números:", numerosDobles); // [2, 4, 6, 8, 10]

// .filter() - filtra elementos que cumplen condición
const numerosPares = numeros.filter(num => num % 2 === 0);
console.log("Números pares:", numerosPares); // [2, 4]

// .forEach() - itera sobre cada elemento
numeros.forEach((num, indice) => {
    console.log(`Elemento ${indice}: ${num}`);
});

// .reduce() - acumula valores
const suma = numeros.reduce((acumulado, numero) => {
    return acumulado + numero;
}, 0); // 0 es el valor inicial
console.log("Suma total:", suma); // 15

// ========== STRINGS - MÉTODOS ÚTILES ==========
const texto = "Hola Mundo";

console.log(texto.toLowerCase()); // "hola mundo"
console.log(texto.toUpperCase()); // "HOLA MUNDO"
console.log(texto.length); // 11 (cantidad de caracteres)
console.log(texto.includes("Mundo")); // true
console.log(texto.substring(0, 4)); // "Hola"

// Template literals (backticks) - para insertar variables
const nombre = "Carlos";
const edad = 30;
const presentacion = `Me llamo ${nombre} y tengo ${edad} años`;
console.log(presentacion);

// ========== CONDICIONALES ==========
const numero_ejemplo = 15;

// if - si se cumple
if (numero_ejemplo > 10) {
    console.log("Es mayor a 10");
}

// if-else - si no
if (numero_ejemplo < 10) {
    console.log("Es menor a 10");
} else {
    console.log("Es mayor o igual a 10");
}

// if-else if-else - múltiples condiciones
if (numero_ejemplo < 10) {
    console.log("Pequeño");
} else if (numero_ejemplo < 20) {
    console.log("Mediano");
} else {
    console.log("Grande");
}

// switch - múltiples casos
const dia = "lunes";

switch (dia) {
    case "lunes":
        console.log("Inicio de semana");
        break;
    case "viernes":
        console.log("Casi fin de semana");
        break;
    default:
        console.log("Otro día");
}

// ========== BUCLES ==========

// for - bucle tradicional
for (let i = 0; i < 5; i++) {
    console.log(`Iteración ${i}`);
}

// while - mientras se cumpla la condición
let contador = 0;
while (contador < 3) {
    console.log(`Contador: ${contador}`);
    contador++;
}

// ========== OPERADORES ==========
const a = 10;
const b = 5;

// Aritméticos
console.log(a + b); // 15
console.log(a - b); // 5
console.log(a * b); // 50
console.log(a / b); // 2
console.log(a % b); // 0 (módulo - resto de la división)

// Comparación (retornan true o false)
console.log(a > b); // true
console.log(a == b); // false
console.log(a === b); // false (=== es más estricto que ==)

// Lógicos
console.log(true && false); // false (AND)
console.log(true || false); // true (OR)
console.log(!true); // false (NOT)

// ========== DOM - MANIPULACIÓN DEL HTML ==========
// DOM = Document Object Model

// Obtener elementos
const titulo = document.getElementById("resultado"); // Por ID
const botones = document.querySelectorAll("button"); // Todos los botones
const parrafos = document.getElementsByTagName("p"); // Por etiqueta

// Cambiar contenido
const elemento = document.getElementById("resultado");
elemento.innerHTML = "<strong>Contenido en HTML</strong>"; // Interpreta HTML
elemento.textContent = "Solo texto sin interpretar HTML"; // Solo texto

// Cambiar atributos
const imagen = document.querySelector("img");
imagen.setAttribute("alt", "Nueva descripción");
imagen.src = "https://via.placeholder.com/300";

// Cambiar estilos CSS
elemento.style.color = "red";
elemento.style.backgroundColor = "yellow";
elemento.style.fontSize = "20px";

// Agregar/Remover clases CSS
elemento.classList.add("destacado"); // Agregar clase
elemento.classList.remove("destacado"); // Remover clase
elemento.classList.toggle("destacado"); // Alternar

// ========== ESCUCHADORES DE EVENTOS ==========
// Eventos: acciones del usuario (clicks, teclas, etc.)

const boton = document.querySelector("button");

// Métodos para escuchar eventos:

// 1. En el HTML: onclick="funcion()"
// 2. Con addEventListener (mejor práctica):
boton.addEventListener("click", function() {
    console.log("¡Botón presionado!");
});

// Con función flecha:
boton.addEventListener("click", () => {
    console.log("Alternativa con función flecha");
});

// Otros eventos comunes:
const input_elemento = document.getElementById("miInput");

// change - cuando cambia el valor
input_elemento.addEventListener("change", () => {
    console.log("El input cambió");
});

// keydown - cuando se presiona una tecla
document.addEventListener("keydown", (evento) => {
    console.log(`Tecla presionada: ${evento.key}`);
});

// ========== ASINCRONÍA BÁSICA ==========
// Código que tarda tiempo (no bloquea el resto)

// setTimeout - ejecuta código después de X milisegundos
setTimeout(() => {
    console.log("Esto se ejecuta después de 2 segundos");
}, 2000);

// setInterval - ejecuta código cada X milisegundos
let contador_interval = 0;
const intervalo = setInterval(() => {
    contador_interval++;
    console.log(`Ha pasado 1 segundo, contador: ${contador_interval}`);
    
    // Detener el intervalo después de 5 segundos
    if (contador_interval >= 5) {
        clearInterval(intervalo);
    }
}, 1000);

// ========== JSON ==========
// JSON: formato para intercambiar datos

// Objeto convertido a JSON
const objetoJSON = {
    nombre: "Ana",
    edad: 28,
    hobbies: ["lectura", "deporte"]
};

const jsonString = JSON.stringify(objetoJSON);
console.log("JSON string:", jsonString);

// JSON convertido a objeto
const jsonDesdeServidor = '{"nombre":"Pedro","edad":35}';
const objeto = JSON.parse(jsonDesdeServidor);
console.log("Objeto desde JSON:", objeto.nombre); // "Pedro"

// ========== TRY-CATCH - MANEJO DE ERRORES ==========
// Útil cuando algo puede fallar

try {
    // Código que puede producir error
    const resultado = 10 / 0; // En JS no es error, es Infinity
    console.log("Resultado:", resultado);
} catch (error) {
    // Si hay error, se ejecuta esto
    console.log("Ocurrió un error:", error.message);
} finally {
    // Se ejecuta siempre, haya error o no
    console.log("Fin del intento");
}

// ========== RESUMEN ==========
console.log("=== FIN DE LOS EJEMPLOS BÁSICOS ===");
