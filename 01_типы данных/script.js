// ТИПЫ ДАННЫХ
console.log('- - ТИПЫ ДАННЫХ - -');


// 1. строки
console.log('- строки -');

const greeting = 'Привет'
const name = "Сергей"
const goodbye = `Пока`

// интерполяция строк

const message = `${greeting}, ${name}!`

console.log(message);

const a = 5
const b = 10
const sum = `Сумма a и b равна ${a + b}`

console.log(sum);


// 2. числа
console.log('- числа -');

const posX = 20
const posY = -100
const posZ = 1.55

const point = (posX + posY +posZ) * 2 / posX

console.log(point);

// Nan - not a Number
console.log('слово' / 100);

// Infinity
console.log(100 / 0);


// 3. Boolean - логический тип
console.log('- Boolean - логический тип -');

const shouldLearn = true
const isNotShould = false

const age = 11
const adult = 39
const isChild = age < 18
const isAdult = adult < 18

console.log(isChild);
console.log(isAdult);


// 4. Null - специальное значение (ничто, пустое или неизвестное значение)
console.log('- Null - специальное значение (ничто, пустое или неизвестное значение) -');

let data = null

console.log(data);


// 5. Underfind - не было присвоено
console.log('- Underfind - не было присвоено -');

let somfing

console.log(somfing);


// 6. Object - объект
// хранение структур ключ: значение, массивы, коллекции map и set, 
// объектом является всё, что можно создать с помощью ключевого слова new
console.log('- Object - объект -');

const user = {
    myname: 'Сергей',
    age: 28,
    isAdjuster: true,
}

console.log(typeof user);

const numbers = [1, 2, 3, 4, 50]
const map = new Map()
const set = new Set()
// const actualityDate = new Data()



// ПРЕОБРАЗОВАНИЕ ТИПОВ ДАННЫХ
console.log('-- ПРЕОБРАЗОВАНИЕ ТИПОВ ДАННЫХ --');

// 1. неявные преобразования
console.log('- неявные преобразования -');

// преобразование number в string
const num = 333
const str = '111'
const result = num + str
// произошло соединение строк, поэтому результатом является 333111

console.log(result);
console.log(typeof result);

// преобразование string в number
console.log(typeof ('10' / '5'));


// 2. явные преобразования типов данных
console.log('- явные преобразования типов данных -');

// преобразование в String
const myAge = 39

console.log(typeof myAge);
console.log(typeof String(myAge));


const isNot = false

console.log(isNot);
console.log(String(isNot));


const obj = {
    key1: 'Значение'
}

console.log(
    String(obj)
);


// преобразование в Number

const thousand = '1000'
const changeStN = Number(thousand)

console.log(thousand);
console.log(typeof thousand);

console.log(Number(true));
console.log(Number(false));
console.log(Number(null));
console.log(Number(undefined));


// преобразование в Boolean

// из Number
console.log(Boolean(-1));
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(2));

// из String
console.log(Boolean('Привет'));
console.log(Boolean('0'));
console.log(Boolean(' '));
console.log(Boolean(''));

// Преобразуются в false
console.log(Boolean(0));
console.log(Boolean(NaN));
console.log(Boolean(''));
console.log(Boolean(null));
console.log(Boolean(undefined));

// Все остальные значения  - в true