// =============================Sección 1: This=========================
/* Palabra clave que hace referencia a su contexto de ejecución */

// Ejercicio 1: ¿Qué imprimirá el siguiente código y por qué?

const objeto = {
  valor: 10,
  metodo: function () {
    console.log(this.valor);
  }
};

const funcionExtraida = objeto.metodo;
funcionExtraida();
// R./ undefined porque es una función suelta, por lo que pierde la referencia


// Ejercicio 2: Implementa un objeto calculadora con métodos sumar, 
// restar y un método resultado que devuelva el valor actual. Usa this correctamente.

const calculaddora = {
  valor: 0,
  sumar: function (a, b) {
    this.valor = a + b;
  },
  restar: function (a, b) {
    this.valor = a - b;
  },
  resultado: function () {
    console.log('el valor actual es: ', this.valor);
  }
}

calculaddora.resultado();
calculaddora.sumar(8, 4);
calculaddora.resultado();
calculaddora.restar(2, 6);
calculaddora.resultado();


// Ejercicio 3: Corrige el siguiente código para que funcione correctamente:
// class Contador {
//   constructor() {
//     this.cuenta = 0;
//   }

//   incrementar() {
//     this.cuenta++;
//   }
// }

// const contador = new Contador();
// const boton = document.querySelector('button');
// boton.addEventListener('click', contador.incrementar);
// ReferenceError: document is not defined

//R./ crear el HTML y corregir la clase
class Contador {
  constructor(cuenta) {
    this.cuenta = cuenta;
  }

  incrementar() {
    this.cuenta++;
  }
}

const contador = new Contador(0);
const boton = document.querySelector('button');
console.log(boton)
boton.addEventListener('click', () => {
  contador.incrementar();
  console.log(contador.cuenta);
});


// =================Sección 2: Closures=============
/* Funciones dentro de otra función, que tienen acceso a variables
  del scope superior
*/

// Ejercicio 4: Explica qué imprimirá el siguiente código:
for (let i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 1000);
}

// R./ 3, 3, y 3 cada segundo - var tiene function-scope, por lo que la misma variable se sobreescribe
// el for NO es una funcion. y por la asincronía el console se ejecuta cuando el for ya terminó.


for (let i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 1000);
}

// R./ 0, 1, y 2 cada segundo -> let si tiene scope de bloque, por lo que en cada iteración se crea un nuevo
// environment, por lo que cada setTimeOut tiene su propio i

for (var j = 0; j < 4; j++) {
  console.log(j)
}
// R./ Acá la instrucción se hace inmediatamente, antes de que el valor cambie porque no hay asincronía


// Ejercicio 5: Crea una función crearMultiplicador(factor) que devuelva una función 
// que multiplique cualquier número por el factor dado.
function crearMultiplicador(factor) {
  return function (numero) {
    return factor * numero
  }
}
const resultado1 = crearMultiplicador(5)(2)
console.log('resultado1: ', resultado1);
const multiplicador10 = crearMultiplicador(10);
const resultado2 = multiplicador10(3);
console.log('resultado2: ', resultado2);

/*Ejercicio 6: Implementa un módulo de carrito de compras con las siguientes características usando closures:

Método para agregar productos
Método para obtener el total
La lista de productos debe ser privada */

const shoppingCart = () => {
  const products = [
    { id: 1, name: 'termo', price: 5000 },
    { id: 2, name: 'coca', price: 10000 },
    { id: 3, name: 'plato', price: 15000 }
  ];

  const addProducts = (product) => {
    products.push(product);
  }

  const getTotal = () => {
    const total = products.reduce((acc, product) => acc + product.price, 0)
    console.log('el total:', total);
  }

  return {
    addProducts,
    getTotal
  }
}

const shopping = shoppingCart();
shopping.getTotal();
shopping.addProducts({ id: 4, name: 'taza', price: 6000 });
shopping.getTotal();

// =========================Sección 3: Currying==========================
/* Transforma una función que recibe varios parámetros en varias 
funciones que reciben un parámetro */

// Ejercicio 7: Convierte la siguiente función en una versión curried:
function calcularDescuento(precio, descuento, impuesto) {
  return (precio - descuento) * (1 + impuesto);
}


function calcularDescuentoWithCurrying(precio) {
  return function (descuento) {
    return function (impuesto) {
      return (precio - descuento) * (1 + impuesto);
    }
  }
}

const result = calcularDescuentoWithCurrying(50000)(5000)(10)
console.log(result);

// Ejercicio 8: Crea una función curried filtrar que tome un criterio y luego un array, 
// y devuelva los elementos que cumplan el criterio.

const filterFunction = (criterio) => {
  return function (array) {
    return array.filter(num => criterio(num));
  }
}

const mayoresA10 = num => num > 10;
const impares = num => num % 2 !== 0;
const esPrimo = num => {
  if (num < 2) {
    return false;
  }
  // Verificar divisores desde 2 hasta la raíz cuadrada del número
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false
    }
  }

  return true
}

const arrResult = filterFunction(mayoresA10)([5, 12, 3, 20])
const arrResult2 = filterFunction(impares)([5, 12, 3, 20])
const arrResult3 = filterFunction(esPrimo)([2, 5, 12, 3, 20])
console.log(arrResult)
console.log(arrResult2)
console.log(arrResult3)


// Ejercicio 9: Implementa una función pipe que tome funciones curried y las ejecute en secuencia.

// ==================Sección 4: Event Loop, Microtasks y Macrotasks===============
/*
  El mecanismo extra que agrega el navegador a la hora de ejecutar código JS de forma tal que,
  se agregan primero las tareas de js al call stack, luego las tareas de las webApi, se asignan a la
  task quee, donde se organizan en micro y macrotareas, que segun su prioridad, después pasan al
  call stack

*/

// Ejercicio 10: ¿En qué orden se ejecutarán los console.log?

console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve()
  .then(() => console.log('3'))
  .then(() => console.log('4'));

console.log('5');

// R./ 1, 5, 3, 4, 2

// Ejercicio 11: ¿Qué imprimirá este código?
async function async1() {
  console.log('A');
  await async2();
  console.log('B');
}

async function async2() {
  console.log('C');
}

console.log('D');

setTimeout(() => console.log('E'), 0);

async1();

new Promise((resolve) => {
  console.log('F');
  resolve();
}).then(() => console.log('G'));

console.log('H');

/* R./
  D -> síncrono
  A -> Síncrono (async)
  c -> Síncrono (async)
  f -> Síncrono (promise)
  H -> Síncrono
  B-> se agrega primero como microtask
  G-> se agrega luego a la microtask
  E-> Macrotask

*/

// Ejercicio 12: Explica por qué este código puede causar problemas y cómo solucionarlo:
/*
while (true) {
  await Promise.resolve();
  // código aquí
}

*/

let condicion = true
while (condicion) {
  await Promise.resolve().then(
    condicion = false,
  )
}
console.log('Salí')

// Una promesa es una microtask, y el ciclo no tiene condición de salida, siempre es verdad.
// Se genera un ciclo infinito que crea microtask en la task quee 

// ====================== Sección 5: Promises =======================

// Ejercicio 13: Implementa una función delay(ms) que devuelva una 
// Promise que se resuelva después de ms milisegundos.


// Ejercicio 14: Crea una función que haga 3 llamadas fetch en paralelo y 
// devuelva todos los resultados. Maneja los errores apropiadamente.


// Ejercicio 15: Implementa tu propia versión de Promise.all llamada miPromiseAll.


// Ejercicio 16: Convierte esta función con callbacks a una que use Promises:
function obtenerUsuario(id, callback) {
  setTimeout(() => {
    callback(null, { id, nombre: 'Usuario' + id });
  }, 1000);
}

const obetenerUsuario = new Promise((resolve) => {
  const success = true;
  setTimeout(() => {
    if (success) {
      resolve(null, { id, nombre: 'Usuario' + id });
    }
  }, 1000)
})

// =======================Sección 6: Primitivos vs Referencias==============
// Ejercicio 17: Predice la salida:

let a = { x: 1 };
let b = a;
let c = { x: 1 };

console.log(a === b); //R/ True -> apuntan a la misma referencia
console.log(a === c); //R/ False -> apuntan a referencias !=s aunque sea el mismo objeto

b.x = 2;
console.log(a.x);  //R./ 2 -> como a y b, apuntan a la misma referencia, se modificó el objeto

// Ejercicio 18: Implementa una función clonProfundo(obj) que clone un objeto con anidación sin usar JSON.parse/stringify.


// Ejercicio 19: Explica por qué este código no funciona como se espera y corrígelo:
function agregarElemento(arr) {
  arr.push(4);
  arr = [1, 2, 3, 4, 5];
}

const miArray = [1, 2, 3];
agregarElemento(miArray);
console.log(miArray);
// R./Modifica el arreglo original, agregando 4, pero reasignar la variable del parámetro no modifica la variable original

// Mutando
function agregarElemento2(arr) {
  arr.push(4);
  arr.push(5);
}

const miArray2 = [1, 2, 3];
agregarElemento2(miArray2);
console.log(miArray2);

// Inmutable
function agregarElemento3(arr) {
  return [...arr, 4, 5]
}

const miArray3 = [1, 2, 3];
const nuevo = agregarElemento3(miArray3);
console.log(miArray3);
console.log(nuevo);


// ========================Sección 7: Spread/Destructuring====================
// Ejercicio 20: Usa destructuring para extraer el segundo elemento y todos los elementos restantes de este array:
const numeros = [10, 20, 30, 40, 50];

// Ejercicio 21: Fusiona estos objetos, pero asegúrate de que los valores de obj2 sobreescriban los de obj1 cuando haya duplicados:

const obj1 = { a: 1, b: 2, c: 3 };
const obj2 = { b: 4, d: 5 };

// Ejercicio 22: Crea una función combinarObjetos que acepte cualquier número de objetos y los combine en uno solo.


// =========================Sección 8: Hoisting===========================
// Ejercicio 23: ¿Qué imprimirá este código?

console.log(A); //R./ undefined
var A = 1;

console.log(b); //R./ Reference Error - Temporarl Dead Zone hasta inicialización
let b = 2;

console.log(suma(2, 3));// R./ 5
function suma(x, y) {
  return x + y;
}

console.log(resta(5, 2)); // R./ Type error, porque en este momento resta es undefined
var resta = function (x, y) {
  return x - y;
};

// Ejercicio 24: Explica qué sucede en este código:
var x = 10; //-> vive en el global scope

function test() {
  console.log(x); //undefined porque se eleva pero aún no se inicializa
  var x = 20;
  console.log(x); //20
}

test();
console.log(x); //10

/*
var tiene scope global o de función, y 
que la variable dentro de la función es diferente de la global, 
aunque tengan el mismo nombre.
Conclusión, están en contextos léxicos diferentes
*/



// =====================Sección 9: Clases===============================

/*Ejercicio 25: Implementa una clase Stack (pila) con los métodos:

push(elemento): Agrega un elemento
pop(): Elimina y devuelve el último elemento
peek(): Devuelve el último elemento sin eliminarlo
isEmpty(): Verifica si está vacía
*/



/*Ejercicio 26: Crea una jerarquía de clases:

Clase base Vehiculo con propiedades marca y modelo
Clase Coche que extienda Vehiculo y agregue numeroPuertas
Clase Moto que extienda Vehiculo y agregue cilindrada
Implementa un método descripcion() en cada clase*/



/* Ejercicio 27: Implementa una clase CuentaBancaria con:

Propiedad privada #saldo
Métodos públicos: depositar, retirar, consultarSaldo
El método retirar debe validar que hay fondos suficientes*/


// ==========================Sección 10: Estructuras de Datos===========
// Ejercicio 28: Implementa las siguientes operaciones con arrays:
const numeros2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// a) Obtener solo los números pares
// b) Multiplicar cada número por 2
// c) Obtener la suma total
// d) Obtener el primer número mayor que 5
// e) Verificar si hay algún número mayor que 8



/*Ejercicio 29: Usa un Set para escribir una función que:

Tome dos arrays
Devuelva un array con los elementos que están en ambos arrays (intersección)
*/




/*Ejercicio 30: Implementa un caché simple usando Map:

Función obtenerDato(clave) que simule una llamada API costosa
Si el dato ya está en caché, devolverlo inmediatamente
Si no, "buscarlo" (simula con setTimeout) y guardarlo en caché
*/





// ====================Ejercicios Integrados (Combinan múltiples conceptos)========

/*Ejercicio 31: Implementa una función debounce(func, delay) que:

Retrase la ejecución de func hasta que hayan pasado delay milisegundos sin que se llame nuevamente
Use closures y el event loop correctamente
Sea útil para optimizar eventos como scroll o resize */



/*Ejercicio 32: Crea un sistema de observadores (Observer Pattern):

Clase Observable que permita suscribirse a eventos
Los suscriptores deben recibir notificaciones cuando ocurra un evento
Usa clases, closures y manejo de referencias apropiadamente*/



/*Ejercicio 33: Implementa una función asyncMap(array, asyncFunction) que:

Tome un array y una función asíncrona
Aplique la función a cada elemento
Devuelva una Promise con el array resultante
Ejecute las operaciones en paralelo (no secuencialmente)*/





/*Ejercicio 34: Crea una clase RateLimiter que:

Limite el número de llamadas a una función en un período de tiempo
Use Promises para encolar las peticiones excedentes
Implemente correctamente el manejo del event loop*/



/*Ejercicio 35: Implementa tu propia versión simplificada de async/await:

Crea una función ejecutarAsync que tome un generator function
Maneja las Promises dentro del generator
Simula el comportamiento de async/await*/