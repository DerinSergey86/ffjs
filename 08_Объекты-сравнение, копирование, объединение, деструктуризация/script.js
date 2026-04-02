// -- Объекты pt.2 --
console.log('-- Object pt.2 --');

// объект это ссылочный тип данных

const obj1 = {age: 39}
const obj2 = {age: 39}

console.log(obj1 == obj2); // false (объекты ссылаются на разные области в памяти)

const obj3 = {}
const obj4 = {}

console.log(obj3 == obj4); // false (объекты ссылаются на разные области в памяти)


const obj5 = {name: 'Serzh'}
const obj6 = obj5

console.log(obj5 === obj6); // true (объекты ссылаются на одну область в памяти)

obj6.name = 'Сергей'

console.log(obj5); // 'Сергей', хотя мы меняли поле объекта obj6


// - сравнение объектов -

const obj7 = {
    name1: 'Серегей',
    age: 39,
}

const obj8 = {
    name1: 'Серегей',
    age: 39,
}

const areObjectsEqual = (object7, object8) => {
    const keys7 = Object.keys(object7)
    const keys8 = Object.keys(object8)

    console.log('Длина keys7:', keys7.length); // Длина keys7: 2
    console.log('Длина keys8:', keys8.length); // Длина keys8: 2

    if (keys7.length !== keys8.length) {       
        return false
    }

    for (const key in obj7) {
        if (object7[key] !== object8[key]) {
            return false
        }
    }

    return true
}

console.log(
    'Равныли объекты obj7 и obj8:',
    areObjectsEqual(obj7, obj8)
);                                  // Равныли объекты obj7 и obj8: true
// работает только с (однослойными) объектами в которые не вложены другие объекты
 


// сравнение "неплоских", многослойных объектов

const areObjectsEqualRecurse = (object7, object8) => {
    const keys7 = Object.keys(object7)
    const keys8 = Object.keys(object8)

    console.log('Длина keys7:', keys7.length); // Длина keys7: 2
    console.log('Длина keys8:', keys8.length); // Длина keys8: 2

    if (keys7.length !== keys8.length) {       
        return false
    }

    for (const key in obj7) {
        const value1 = object7[key]
        const value2 = object8[key]
        const areValuesObjects = 
            typeof value1 === 'object' && typeof value2 === 'object' // true

            if (areValuesObjects) {
                return areObjectsEqualRecurse(value1, value2) // это и есть рекурсия
            }

        if (value1 !== value2) {
            return false
        }
    }

    return true
}


// - клонирование объекта -

const obj9 = {firstName: 'Serzh'}
const obj10 = {}

for (const key in obj9) {
    obj10[key] = obj9[key]
}

obj10.firstName = 'Сергей'   //  значение свойства obg9 не изменится

console.log('obj9:', obj9);
console.log('obj10:', obj10);


// - клонирование объекта через jbject.assign -

const obj11 = {firstName: 'Serzh'}
const obj12 = Object.assign({}, obj11)  // получена независимая копия объекта

// - клонирование объекта через спред оператор "..." (оператор расширения) -

const obj13 = {firstName: 'Serzh'}
const obj14 = {...obj13}            // получена независимая копия объекта



// - объединение объектов -

const obj15 = {firstName: "Сергей"}
const obj16 = {age: 39}
const obj17 = {
    firstName: 'Serzh',              // в конечный объект попадёт значение из последнего объекта
    isDeveloper: true,               // при одинаков значении имен свойств    
}

const user = Object.assign({}, obj15, obj16, obj17) // получен объект user
                                                    // объединивший obj15, obj16, obj17
console.log('user:', user);


// через спред оператор
const obj18 = {firstName: "Сергей"}
const obj19 = {age: 39}
const obj20 = {
    firstName: 'Serzh',              // в конечный объект попадёт значение из последнего объекта
    isDeveloper: true,               // при одинаков значении имен свойств    
}

const user2 = {...obj15, ...obj16, ...obj17} // получен объект user
                                                    // объединивший obj15, obj16, obj17
console.log('user2:', user2);

// такое объединение позволяет объединить лишь плоские (однослойные) объекты



// - Опциональная цепочка, Optional chaining "?." -

const user3 = {
    firstName: 'Serzh',
    age: 39,
    address: {
        city: 'NNov',
        zipcode: 123456,
    },
}

console.log(user3.address?.city); // ?. значит - если в объекте user3 есть св-во address
                                  // и если он является обектом, тогда обращаемся к св-ву City


const guest1 = {
    firstName: 'Василий',
    age: 30,
    orderInfo: {
        roomType: 2,
        stayDates: {
            from: '31.03.2026',
            to: '04.04.2026',
        },
    },
}

const guest2 = {
    firstName: 'Victor',
    age: 465,
}

const logGuestInfo = (guest) => {
    console.log(`
        Имя: ${guest.firstName}
        Возраст: ${guest.age}
        Дата выезда: ${guest.orderInfo?.stayDates?.to ?? 'Не указана'}
        `);                             // ?? оператор нулевого слияния
                                        // если слева underfind или null
}                                       // то вернётся то, что справа


// - Деструктуризация объекта -

const someUser = {
    name1: 'Serzh',
    age: 39,
    isDeveloper: true,
}

// const name1 = someUser.name1
// const age = someUser.age
// const isDeveloper = someUser.isDeveloper

// или

const {
    name1,
    age,
    isDeveloper,
} = someUser

console.log('name:', name1);                // name: Serzh
console.log('age:', age);                   // age: 39
console.log('isDeveloper:', isDeveloper);   // isDeveloper: true


// пример использования

const logAddress =({  // деструктуризация объекта происходит в (параметрах)
    city,
    street,
    houseNumber,
    apartmentNumber,
}) => {
    console.log(`
        Адрес:
        г. ${city}, ул. ${street},
        д. ${houseNumber}, кв. ${apartmentNumber}
        `);
}

logAddress({
    city: 'Москва',
    street: 'Пушкина',
    houseNumber: 25,
    apartmentNumber: 52,
})


// - Деструктуризация с переименованием -

const user4 = {
oldName: 'Serzh'
}

const admin = {
oldName: 'Admin'
}

const { oldName:newName } = user4
const { oldName: adminMame } = admin


// - деструтуризация со значением по умолчанию -

const { key = 'не указан' } = objectName

// - деструтуризация с переименованием и значением по умолчанию -

const { oldKey: newKey = 'не указан' } = objectName


// - остаточные или rest параметры -

const logUser = (user5) => {
    const {name1, age, city, ...otherInfo} = user5
// сущность otherInfo отвечает за остаточные параметры
// прописывается только в самом конце
// в сущности, написанной последней, при деструктуризации свойств, 
// перед которой прописан оператор "...", будет храниться объект, в который
// попадут все свойства, которые не были диструктурированы  

console.log(`
    Имя: ${name1}
    Возраст: ${age}
    Город: ${city}
    `);
console.log('Дополнительная информация:', otherInfo);
}

logUser({
    name1: 'Serzh',
    age: 39,
    city: 'NNov',
    compony: 'Guild',
    jobPost: "Grandmaster",
})