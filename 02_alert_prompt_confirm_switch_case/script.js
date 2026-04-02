// // -- Alert --

alert('Привет!')

const message = 'Сообщение из переменной'

alert(message)


// -- Prompt --
const userAge = +prompt('Сколько вам лет?', `укажите количество полных лет`)

if (userAge >= 18) {
    console.log('Доступ разрешён');
} else {
    console.log('Доступ запрещён');
}

console.log(`Возраст ${userAge} лет`);



// -- Конструкция Switch case --

let howOldUser = +prompt('Сколько вам лет?', '18')

switch (howOldUser) {
    case 0: {
        console.log('Ни за что');
        break
    }
    case 18: {
        console.log('Добро пожаловать');
        break
    }
    case 1000: {
        console.log('Да, владыка');
        break
    }
    default: {
        console.log(`Ваш возраст ${howOldUser} лет`);   
    }
}


let howOldYou = +prompt('Сколько вам лет?', '18')

switch (howOldUser) {
    case howOldYou < 1: {
        console.log('Ни за что');
        break
    }
    case howOldYou === 18: {
        console.log('Добро пожаловать');
        break
    }
    case howOldYou > 125: {
        console.log('Да, владыка');
        break
    }
    case howOldYou >0 && howOldYou <= 125: {
        console.log(`Ваш возраст ${howOldUser} лет`);   
    }
    default: {
        console.log('Некорректные данные');
    }
}