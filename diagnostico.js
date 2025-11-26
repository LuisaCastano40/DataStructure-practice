'use strict'

//HOISTING Y SCOPE
console.log(a);
var a = 5;
// console.log(b);
let b = 10;

// ¿Qué se imprime y por qué?
/*
    a -> Undefined
    b -> Error
*/


// Context y This ---------------------------------------------
const obj = {
    name: 'Copa',
    regular: function () { return this.name; },
    arrow: () => { return this.name; },
    nested: function () {
        const inner = () => this.name;
        return inner();
    }
};


console.log('fn 1: ', obj.regular());
console.log('fn 2: ', obj.arrow());
console.log('fn 3: ', obj.nested());

// ¿Qué imprime cada uno y por qué?

/*
    fn 1:  Copa
    fn 2:  undefined
    fn 3:  Copa
*/


// Closures y Currying --------------------------
function multiply(a) {
    return function (b) {
        return function (c) {
            return a * b * c;
        }
    }
}

// Implementa una versión mejorada que pueda llamarse así:
// multiply(2)(3)(4) === 24
// multiply(2, 3, 4) === 24


// Event loop

console.log('1');

setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');

// ¿Cuál es el orden de salida? Explica el por qué.
/*
    1 Secuencial
    4 Secuencial
    3
    2
*/

// Primitivos vs Referencias

let x = { count: 1 };
let y = x;
y.count = 2;
console.log('obj', x.count); // ¿?
//    obj 2


let arr1 = [1, 2, 3];
let arr2 = arr1;
arr2.push(4);
console.log('arr', arr1); // ¿?
//    arr [ 1, 2, 3, 4 ]

// Explica y proporciona formas de evitar mutaciones