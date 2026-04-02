// -- While --
console.log('-- While --');


let count = 0

while (count < 10) {
    console.log(count);
    count++
}

// while в реальной практике применяется редко (легко положить приложение)


// - do while -
console.log('-- do While --');

let doCount = 100

do {
    console.log(doCount);
    doCount++
} while (doCount < 10)

 
    // - for -
console.log('-- for --');

console.log('цикл начинается...');


for (let i = 0; i < 4; i++) {
    console.log(i)
}

console.log('...цикл окончен');

// область видимости переменной i ограничена телом цикла 



// - break -
console.log('-- break --');

let newCount = 1

console.log('цикл начинается...');

while (newCount < 10) {
    console.log(newCount);
    
    if (newCount % 5 === 0) {
    console.log('цикл прерван break');
    break   
    }

    newCount++
}

console.log('...цикл окончен');


console.log('цикл начинается...');

for (let i = 0; i < 10; i++) {
    console.log(i);
    
    if (i === 3) {
    console.log('цикл прерван break');
    break   
    }
}

console.log('...цикл окончен');


// - continue -
console.log('-- continue --');

console.log('цикл начинается...');

for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
        continue
    }

    console.log(i);
}

console.log('...цикл окончен');