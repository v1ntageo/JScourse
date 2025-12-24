'use strict';

const globalVar = 'Я глобальная';
let changeableVar = 100;

const user = {
  name: 'Андрей',
  age: 25,
  city: 'My city',

  greet() {
    console.log(`Привет, я ${this.name}`);
  },

  updateAge(newAge) {
    this.age = newAge;
  }
};

user.country = 'RUSSIA';
delete user.city;

const userJSON = JSON.stringify(user);
const parsedUser = JSON.parse(userJSON);

function sum(a, b) {
  return a + b;
}

const multiply = function(x, y) {
  return x * y;
};

function processNumbers(num1, num2, callback) {
  return callback(num1, num2);
}

const result = processNumbers(5, 3, sum);

const original = { a: 1, b: { inner: 'текст' } };

const shallowCopy = { ...original };

const deepCopy = JSON.parse(JSON.stringify(original));

if (typeof window !== 'undefined') {
  console.log('Высота окна:', window.innerHeight);
} else {
  console.log('Запущено не в браузере (вероятно, Node.js)');
}

console.log('Глобальный объект:', globalThis);

console.log('Лог:', user);
console.dir(user);
console.table([user, parsedUser]); 

function scopeExample() {
  const localVar = 'Я локальная';
  console.log(localVar);
  console.log(globalVar);
  
  function inner() {
    console.log('Внутренняя функция видит:', localVar);
  }
  inner();
}

scopeExample();

let a = 10;
let b = 5;

const sumResult = a + b;
const isGreater = a > b;

const logicalAnd = (a > 0) && (b > 0);
const logicalOr = (a < 0) || (b > 0);

a += 3;

user.greet();
user.updateAge(26);
console.log('Новый возраст:', user.age);

console.log('Старт');
setTimeout(() => {
  console.log('Выполнено через 500мс');
}, 500);

console.log('Тип user:', typeof user);
console.log('Тип sum:', typeof sum);

console.log('\n=== ИТОГИ ===');
console.log('Глобальная переменная:', globalVar);
console.log('Объект user:', user);
console.log('user в JSON:', userJSON);
console.log('Результат сложения:', result);
console.log('Копия original:', deepCopy);
