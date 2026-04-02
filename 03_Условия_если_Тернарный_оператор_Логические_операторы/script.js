// -- УСЛОВИЯ IF ELSE --

const year = 2026

// инструкция if обрабатывает значение в круглых скобках,
// и приводит его к булевому значению
// при значении true блок в {} выполняется
if (year === 2026) {
    console.log(`Сейчас ${year} год.`);
} else if (year < 2026) {
    console.log('Прошлое');
} else if (year > 2026) {
    console.log('Будущее');
} else {
    console.log('Неверное значение');    
}



//-- ТЕРНАРНЫЙ ОПЕРАТОР ? --

// проверяет условие слева, и в случае значения true выполняеткод после
const curYear =2026
const message = curYear === 2026 
    ? `Сейчас ${curYear} год.` 
    : curYear < 2026 
        ? 'Прошлое'
        : 'Будущее'

console.log(message);



// -- ЛОГИЧЕСКИЕ ОПЕРАТОРЫ --
// - оператор или || -
// если хотя бы один операнд слева ил справа будет истинным то,
// всё выражение преобразуется в true,
// а в ином случае в false

false || false // false
true || false // true
false || true // true
true || true // true

const age = 17
const withParent = true

if (age > 18 || withParent) {
    console.log('Проходите');    
} else {
    console.log('Несовершеннолетним вход закрыт');
}

// || вычисляет все операторы слева направо, 
// приводит их к boolean,
// присваивает первый вычесленный true,
// в случае всех false присваивает последний операнд

let result = '' || false || null || undefined || 0 || 'Привет' || 'Пока'

console.log(result);

result = null || '' || 100 || 200 || 300

console.log(result);


//- оператор и && -
// если один операнд будет ложным, то всё выражение преобразуется в false

false && false // false
true && false // false
false && true // false
true && true // true

const moneyInWallet = 5
const iceCreamPrice = 2
const isStoreOpen = true

if (iceCreamPrice < moneyInWallet && isStoreOpen) {
    console.log('Покупаем мороженое');
} else {
    console.log('No price, no ice');
}

// && вычисляет все операторы слева направо, 
// приводит их к boolean,
// присваивает первый вычесленный false,
// в случае всех true присваивает последний операнд
result = 'Привет' && true && 5 && null && 10

console.log(result);



//- Операторот не ! -
//  приводит значение к булевому типу,
// затем инвертирует его на противоположное

console.log(!true) // false;
console.log(!false) // true;

console.log(!'') // true;
console.log(!'Привет') // false
console.log(!0) // true
console.log(!111) // false

// Пример комбинирования

const myName = 'Сергей'
const curAge = 39
const bestDeveloper = false
const hasYoung = false
const bestAdjuster = true
const hasInterest = true

if (myName !== 'Сергей') {
    console.log('Все хотят быть Серёгой');
} else if (curAge < 23) {
    console.log('Никогда не поздно!');
} else if (!bestDeveloper || !hasYoung || bestAdjuster && hasInterest) {
    console.log('Серёга, давай играть в разработчика ;)');
} 

// && выполняется раньше чем || т.к. имеет больший приоритет