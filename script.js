"use strict";

let userName = prompt("Введіть ваше ім'я:");
let ageString = prompt("Введіть ваш вік:");
let city = prompt("Введіть ваше місто:");
let favoriteColor = prompt("Введіть ваш улюблений колір:");
let isWorking = confirm("Ви зараз працюєте?");

let age = Number(ageString);
let isAdult = age >= 18;

console.log("--- Типи даних ---");
console.log("userName:", typeof userName);
console.log("ageString:", typeof ageString);
console.log("age:", typeof age);
console.log("city:", typeof city);
console.log("favoriteColor:", typeof favoriteColor);
console.log("isWorking:", typeof isWorking);
console.log("isAdult:", typeof isAdult);

let resultMessage = `Результати анкети:
Ім'я: ${userName}
Вік: ${age}
Повнолітній: ${isAdult}
Місто: ${city}
Улюблений колір: ${favoriteColor}
Працює: ${isWorking}`;

console.log("--- Результат ---");
console.log(resultMessage);
alert(resultMessage);