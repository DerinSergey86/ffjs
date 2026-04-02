// -- Function --
console.log('-- Function --');

// -- function declaration --

function functionName() {
    console.log('Hello')
}

functionName()


// - область видимости -

const mesage = 'Привет'

function logMesage() {
    console.log(mesage)
}

logMesage()

console.log(`${mesage}, друг!`);
// если переменная message будет находится в теле функции, то log её не увидит


// - глобальная видимость, внутри функции, и внутри цикла -
const newMessage = 'Глобальный привет!'

function newlogMessage() {
    const newMessage = 'Локальный привет!'

    console.log(mesage);

    for (let i = 1; i < 4; i++) {
    const newMessage = `Итерация цикла №${i}`
    console.log(newMessage);
    
    }
}

newlogMessage()

console.log(newMessage);


// - локальная область видимости внутри {}

{
    const number = 1
    console.log(number)

    {    
        const number = 2
        console.log(number)
    
        {
            const number = 3
            console.log(number)
        }
    }
}

console.log(number);
// внутренние переменные не видны снаружи
// любая внутренняя область видимости видит переменные снаружи



// функция может принимать при вызове данные (параметры), 
// которые будут использованы в теле функции

function anotherLogMessage(message, count) {
    for (let i = 0; i < count; i++) {
        console.log(message);
    }
}

anotherLogMessage('Привет!', 3)
anotherLogMessage('Пока!', 2)


// -- возврат значения (return) --

function sum(a, b) {
    return a + b

    console.log('После return'); // инструкции после return не выполняются
}

console.log(sum(111, 222));



function getAgeType(age) {
    if (typeof age !== 'number') {
        return 'Возраст указан некорректно'
    }

     if (age < 1 || age > 125) {
        return 'Такого возраста не может быть'
     }

     if (age < 18) {
        return 'Несовершеннолетний'
     }

     return "Взрослый"
}



function getSecretMessage(name) {
    if (!name) return     
    return "О, а я тебя знаю! Ты же тот самый ${name}"
}

console.log(
    getSecretMessage(красавчик)
);
