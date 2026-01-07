// 1 задание
let num = +prompt("Введите количество бананов");

for (let i = 1; i <= num; i++) {
    if (i === 1) {
        console.log(i + " banana");
    } else {
        console.log(i + " bananas");
    }
}

// 2 задание
let num1 = +prompt("Введите число");
let even = 0;

for (let i = 2; i < num1; i += 2) {  
 even += i;
}

console.log("Сумма всех четных чисел " + even);

// 3 задание
let num2 = +prompt("Введите число:");
let num3 = +prompt("Введите степень:");
let result = 1;

for (let i = 1; i <= num3; i++){
result *= num2;
}

console.log("Результат: " + result);



