// -- Оюъкты --
console.log('-- Object --');

// предназначен для хранения непримитивных сущностей

const firstEmptyObject = {}

const secondEmptyObject = new Object()


// объект состоит оз наборов свойств: пар - ключ: значение
// ключ, это всегда строка. Свойство может быть любым типом данных.

const user = {
    'registration date': '06.09.1986',
    "last-auth": '31.03.2026',
    age: 39,
    isAdult: true,
    job: adjuster,
    fatigue: null,
    sins: undefined,
    sddress: {
        city: "Нижний Новгород",
        zipCode: 333333,
    },
    sayHi: () => console.log('Hi!'), // Метод - функция внутри объекта
}

console.log(user.age);
console.log(user['registration date']);

user.sayHi(); // выыод Hi! в консоль



// - Добавление, изменение и удаление свойст объекта - 

const anotherUser = {};

anotherUser.name = 'Serzh' // добавление свойства
anotherUser['is disciple'] = true // добавление свойства

console.log(anotherUser);

anotherUser.name = 'Сергей' // изменение свойства

console.log(anotherUser);

delete anotherUser.name     // удаление свойства объекта
delete anotherUser['is disciple']  // удаление свойства объекта

console.log(anotherUser);


// запись значения объекта через переменную

const userName = 'Serzh'
const age = 39

const anotherOneUser ={
    userName,
    age,
}

console.log(anotherOneUser);


// особенности омен свойст (ключей)
// ключи объктов (имена свойств), это всегда строки

const obj = {
    333: 'Example',
}

console.log(obj['333']);


// имена свойств могут быть вычисляемыми

const propName = prompt('Свойство с каки именем добывить в объект?')
const propValue = prompt(`Какое значение записать в свойство ${propName}`)

const obj1 = {
    [propName]: propValue, // при вычисляемом ключе, обязательно указывать его в []
}

console.log(obj1);


// Проверка существования свойства в объекте

const someUser = {
    someName: 'Serzh',
    age: 39,
    isDeveloper: true,
}

console.log('isDeveloper' in someUser);


// Перебор свойства объекта через цикл for in

for (const key in someUser) {
    console.log(key)            // вывод в консоль имен свойств объекта
}

for (const key in someUser) {
    console.log(someUser[key])            // вывод в консоль значений свойств объекта
}