// -- Function --
console.log('-- Function --');

// -- function declaration --

functionName(2, 3) // позволяет использовать её, до фактического объявления в коде

function functionName(a, b) {
    return a + b
}



// - возмозность перезаписи функции -


function logMesage() {
    console.log('Привет!')
}

logMesage(); // Пока!

function logMesage() {
    console.log('Пока!')
}


// - доступ к неявной переменной arguments -
// в этой переменной в формате массива, будут перечислены значения, 
// переданных в функцию аргументов 
// (полезен, когда функция принимает неопределённое количество парпаметров)

function logAll() {
    console.log(arguments);
}

logAll('Привет', 333, true)


// - у фунций объявленных подобным образом,
//  есть особенность работы с контекстом this -



// --  function Expression  --
// фунция записывается как фунциональное выражение и
// присваивается в переменную

const logHello = function() {
    console.log('Привет!');
}

logHello()

// отличия от function declaration:
// 1. такую функцию нельзя переопределить
// 2. такую функцию нельзя использовать в коде до её объявления


// --  Стрелочные функции  --


const logHelloAF = () => {
    console.log('Привет!');
}

logHelloAF()

// у функций объявленных подобным образом нет контеста
// ключевое слово this укажет на родительскую область видимости


// неявный возврат из функции, при записи её в одну строку
// т.е. нет ключевого слова return и фигурных скобок

const sum = (a, b) => a + b

console.log(sum(1,2));


// --  Функции-колбэки  --

const newLogMessage = (actionBefore, actionAfter) => { 
    actionBefore()
    console.log('Привет!');
    actionAfter()
};

    //  fn1 и fn2
    // попали в тело функции как параметры actionBefore, actionAfter
const fn1 = () => console.log('before'); // это и есть callback функции
const fn2 = () => console.log('after');

newLogMessage(fn1, fn2); // fn1 и fn2 переданы аргументами


// - функция как оезулььтат фунции -

const validate = (hasAccess) => {
    if (hasAccess) {
        return () => console.log('Доступ разрешён!');
    } else {
        return () => console.log('Доступ запрещён!');
    }
};


const anotherLogMessage = validate(true);

anotherLogMessage(); // Доступ разрешён!


// - как правилно называть функции -

// функции называют использую CamelCase: 
// Первая буква строчная, остальные слова с заглавной (calculateTotal, sendEmail).
// Основные глаголы-префиксы (Actions)
// get… — возвращает значение (например, getUserData, getPrice).
// set… — устанавливает значение (например, setUsername, setActive).
// calc… — вычисляет значение (например, calculateTotal, calcArea).
// create… — создает сущность (например, createDOMNode, createUser).
// check… — проверяет что-то и возвращает логическое значение (например, checkPermission).
// show… / hide… — показывает или скрывает элементы интерфейса (showModal, hideSidebar).
// update… — обновляет данные (updateProfile).
// delete… / remove… — удаляет (deleteComment, removeItem).
// fetch… — получает данные из внешнего источника (API)


