let str = '1.2.3.4.5.6.7.8.9.10.11';
let arrays = str.split('.')
let FirstNum = [];
let SecNum = [];

for(let i = 0; i < arrays.length; i++) {
    let number = Number(arrays[i]);
    if (number % 2 === 0) {
        FirstNum.push(number);
    } else {
        SecNum.push(number)
    }
}
console.log(FirstNum);
console.log(SecNum);



let aray = [];

for (let s = 0; s < 100; s++) {

    let text = prompt("Введите команду ");

    if (text === "stop") {
        break;
    }

    let parts = text.split(", ");
    let command = parts[0];
    let name = parts[1];

    if (command === "add") {
        aray.push(name);
        console.log("Добавлено:", name);
    }

    if (command === "del") {
        let newArray = [];

        for (let j = 0; j < aray.length; j++) {
            if (aray[j] !== name) {
                newArray.push(aray[j]);
            }
        }

        aray = newArray;
        console.log("Удалено:", name);
    }

    console.log(aray);
}

console.log("Итоговый массив:");
console.log(aray);