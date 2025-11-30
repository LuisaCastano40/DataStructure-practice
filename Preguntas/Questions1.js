// ===========Preguntas de Entrevista Comunes================

// Pregunta 1: Explica la diferencia entre == y === en JavaScript.
/* === es comparación estricta, en cambio == No, la comparación estricta valida valor y tipo, == sólo valor */


// Pregunta 2: ¿Qué es el "Temporal Dead Zone" en JavaScript?
/* Un estado en el contexto de ejecición, en el cual se elevan las variables const y 
let cuando están declaradas pero aún no inicializadas */

// Pregunta 3: ¿Cuál es la diferencia entre function declaration y function expression?
/*
    function declaration -> tiene explícitamente la palabra function, tiene hoisting completo y 
    al ser owners de un contexto de ejecución, pueden añadir valor a this
    function expression -> ()=>{} o arrow functión, busca ser una forma moderna más concreta
    de definir variables, no tiene hoisting, por lo que no puede ser dueño de si propio entorno de
    ejecució, lo que a su vez hace que no pueda añadir valor a this, aunque si pueda heredarlo
*/

// Pregunta 4: Explica cómo funciona la herencia prototípica en JavaScript.

/*
    básicamente, tenemos dos bjetos, objeto 1 y objeto 2, si definimos a objeto 2 como
    prototipo de objeto 1, básicamente cuando accedamos a una propiedad de objeto uno, que
    no esté definida específicamente en sí mismo, el contexto de ejecución va a su prototipo y
    toma dicha propieda dde allí. Es como si expandiéramos un objeto sin modificar sus
    atributos básicos
*/

// Pregunta 5: ¿Qué son los memory leaks y cómo se pueden prevenir en JavaScript?

/* Fugas de memoria,  */

// Pregunta 6: ¿Cuándo usarías Map en lugar de un objeto plano?
/* 
    
*/

// Pregunta 7: Explica el concepto de "event bubbling" y "event capturing".
/*

*/

// Pregunta 8: ¿Qué es "callback hell" y cómo lo solucionarías?
/*
    
*/