// Crea un type para un vuelo de Copa Airlines con:
// - flightNumber (string)
// - origin y destination (string)
// - departureTime (Date)
// - status ('onTime' | 'delayed' | 'cancelled')
// - passengers (array de objetos con name, seatNumber)


let flightNumber: string = '';
let origin: string = '';
let destination: string = '';
let departureTime: Date = new Date;
let status: enum = ['onTime', 'delayed', 'cancelled']
let passengers: [{
    name: string,
    seatNumber: number
}] =
    [{ name: 'pepita', seatNumber: 5 }]

//    Generics

// Implementa una función genérica que:
// - Tome un array de cualquier tipo
// - Retorne el primer elemento o undefined si está vacío
// - Mantenga el tipo correcto en el retorno

const returnValue = (arr: any[]): any[] => {
    let value: any = arr[0] ? arr[0] : undefined;
    let newArr: any[] = newArr.push(value)
    return newArr
}

//    Type Guards
type Admin = { role: 'admin'; permissions: string[] };
type User = { role: 'user'; email: string };

// Implementa una función que determine el tipo correctamente

const role = (data : string | string []) => {
    if(data && typeof(data) === 'string'){
        return 'user'
    }

    return 'admin'
}