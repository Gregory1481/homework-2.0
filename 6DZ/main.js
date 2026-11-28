// Задание 1.
// Дан массив пользователей:
// const users = [
//   { name: 'Alex', age: 24, isAdmin: false },
//   { name: 'Bob', age: 13, isAdmin: false },
//   { name: 'John', age: 31, isAdmin: true },
//   { name: 'Jane', age: 20, isAdmin: false },
//]
// Добавьте в конец массива двух пользователей:
// { name: 'Ann', age: 19, isAdmin: false },
// { name: 'Jack', age: 43, isAdmin: true }

// Задание 2.
// Используя массив пользователей users из предыдущего задания, напишите функцию getUserAverageAge(users), которая возвращает средний возраст пользователей.

// Задание 3.
// Используя массив пользователей users из предыдущего задания, напишите функцию getAllAdmins(users), которая возвращает массив всех администраторов.

// Задание 4.
// Напишите функцию first(arr, n), которая возвращает первые n элементов массива. Если n == 0, возвращается пустой массив [], если n == undefined, то возвращается массив с первым элементом.

// Задание 1
const users = [
  { name: "Alex", age: 24, isAdmin: false },
  { name: "Bob", age: 13, isAdmin: false },
  { name: "John", age: 31, isAdmin: true },
  { name: "Jane", age: 20, isAdmin: false },
];

users.push(
  { name: "Ann", age: 19, isAdmin: false },
  { name: "Jack", age: 43, isAdmin: true },
);

console.log("Задание 1:", users);

// Задание 2
function getUserAverageAge(users) {
  if (users.length === 0) return 0;

  const totalAge = users.reduce((sum, user) => sum + user.age, 0);
  return totalAge / users.length;
}

console.log("Задание 2 (средний возраст):", getUserAverageAge(users)); // 25

// Задание 3
function getAllAdmins(users) {
  return users.filter((user) => user.isAdmin);
}

console.log("Задание 3 (администраторы):", getAllAdmins(users));

// Задание 4
function first(arr, n) {
  if (n === 0) {
    return [];
  }
  if (n === undefined) {
    return arr.length > 0 ? [arr[0]] : [];
  }
  return arr.slice(0, n);
}

console.log("Задание 4 (n = 3):", first(users, 3));
console.log("Задание 4 (n = 0):", first(users, 0));
console.log("Задание 4 (n = undefined):", first(users));
