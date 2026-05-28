// Завдання 1. Змінні та типи даних
console.log("--- Завдання 1 ---");

// 1. Примітивні типи
const text = "Привіт";
const num = 69;
const myBoolean = true;
const myNull = null;
let notDefinedYet;
const mySymb = Symbol("id");
const bigNum = 999999999999999n;

// Виправлено: використані правильні імена змінних
console.log(typeof text, typeof num, typeof myBoolean, typeof myNull, typeof notDefinedYet);

// 2. Перетворення типів
console.log(String(100));
console.log(Number("42"), Number(true)); // true стає 1
console.log(Boolean(0), Boolean("hello")); // 0 це falsy

// 3. Шаблонні рядки
const name = "Софія";
const age = 19;
const university = "ХАІ";
console.log(`Студент: ${name}, вік: ${age}, університет: ${university}`);

// 4. Різниця між == та ===
console.log("5 == '5':", 5 == '5');   // true (приводить типи)
console.log("5 === '5':", 5 === '5'); // false (різні типи: number і string)
console.log("null == undefined:", null == undefined); // true
console.log("null === undefined:", null === undefined); // false


// Завдання 2. Умови та логіка
console.log("\n--- Завдання 2 ---");

// 1. Функція getGrade
function getGrade(score) {
    if (typeof score !== 'number' || score < 0 || score > 100 || isNaN(score)) {
        return "невалідний бал";
    }
    if (score >= 90) return "відмінно";
    if (score >= 75) return "добре";
    if (score >= 60) return "задовільно";
    return "незадовільно";
}
console.log("Оцінка 85:", getGrade(85));
console.log("Оцінка -5:", getGrade(-5));
console.log("Оцінка 'сто':", getGrade("сто"));

// 2. Функція getSeasonUA (switch)
function getSeasonUA(month) {
    switch (month) {
        case 12: case 1: case 2: return "Зима";
        case 3: case 4: case 5: return "Весна";
        case 6: case 7: case 8: return "Літо";
        case 9: case 10: case 11: return "Осінь";
        default: return "Невідомо";
    }
}
console.log("Місяць 4:", getSeasonUA(4));
console.log("Місяць 10:", getSeasonUA(10));

// 3. Тернарний оператор
const studentAge = 19;
const status = studentAge >= 18 ? "повнолітній" : "неповнолітній";
console.log(status);


// Завдання 3. Масиви
console.log("\n--- Завдання 3 ---");

// 1. Масив об'єктів
const students = [
    { name: "Софія", grade: 87, courses: ["JavaScript", "HTML", "CSS"] },
    { name: "Артем", grade: 92, courses: ["HTML", "CSS"] },
    { name: "Марина", grade: 65, courses: ["JavaScript", "HTML"] },
    { name: "Максим", grade: 95, courses: ["HTML", "CSS"] },
    { name: "Вікторія", grade: 55, courses: ["JavaScript", "HTML"] },
    { name: "Віктор", grade: 78, courses: ["JavaScript", "CSS"] }
];

// 2. Модифікація масиву
students.push({ name: "Новий Студент", grade: 100, courses: ["Magic"] }); // Додаємо в кінець
students.pop(); // Видаляємо останнього
students.splice(2, 1); // Видаляємо одного студента з індексом 2 (Марину)
students.splice(1, 0, { name: "Вставлений Студент", grade: 88, courses: ["QA"] }); // Додаємо на індекс 1

// 3. Пошук першого студента з оцінкою > 90
const bestStudent = students.find(s => s.grade > 90);
console.log("Перший з оцінкою > 90:", bestStudent.name);

// 4. Фільтрація тих, хто вчить JavaScript
const jsList = students.filter(s => s.courses.includes('JavaScript'));
console.log('JS студенти:', jsList);

// 5. Розрахунок середнього балу
const sum = students.reduce((acc, s) => acc + s.grade, 0);
console.log('Середній бал:', sum / students.length);


// Завдання 4. Функції
console.log("\n--- Завдання 4 ---");

// 1. Три способи створення функції
function func1(a, b) { return a + b; }
const func2 = function(a, b) { return a + b; };
const func3 = (a, b) => a + b;

// 2. Замикання
function createCounter() {
    let c = 0;
    return {
        increment: () => { c++; return c; },
        decrement: () => { c--; return c; },
        getValue: () => c
    }
}
const myCount = createCounter();
console.log(myCount.increment()); // 1

// 3. Параметри за замовчуванням
function createUser(name, role = "student", isActive = true) {
    return { name, role, isActive };
}
console.log("Користувач:", createUser("Ігор"));

// 4. Rest-параметри
const sumNumbers = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);
console.log("Сума (1, 2, 3, 4):", sumNumbers(1, 2, 3, 4));

// 5. Деструктуризація
function printStudentInfo({ name, grade, courses }) {
    console.log(`${name} має оцінку ${grade}`);
    console.log(`Курси: ${courses.join(", ")}`);
}
printStudentInfo(students[0]);


// Завдання 5. Об'єкти
console.log("\n--- Завдання 5 ---");

// 1. Створення об'єкта
const studentProfile = {
    firstName: "Софія",
    lastName: "Демиденко",
    age: 19,
    university: "ХАІ",
    grades: { math: 85, ecology: 92},
    isActive: true,
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    getAverageGrade() {
        const gradesArr = Object.values(this.grades);
        return gradesArr.reduce((a, b) => a + b, 0) / gradesArr.length;
    }
};

console.log(studentProfile.university); // крапка
const dynKey = 'age';
console.log(studentProfile[dynKey]); // дужки для змінної

console.log('Ключі:', Object.keys(studentProfile));
console.log('Значення:', Object.values(studentProfile));
console.log('Пари:', Object.entries(studentProfile));

// Spread оператор
const copyProf = { ...studentProfile, isActive: false };

// Optional chaining
console.log(studentProfile.grades?.lab); // undefined, помилки не буде
console.log(studentProfile.mentor?.name ?? 'Не призначено');


// Завдання 6. Ланцюжки методів масивів
console.log("\n--- Завдання 6 ---");

// 1. Масив товарів (8 штук)
const products = [
    { name: "Ноутбук", price: 25000, category: "electronics", inStock: true, quantity: 5 },
    { name: "Hogwarts Legacy", price: 1200, category: "games", inStock: true, quantity: 15 },
    { name: "Стіл", price: 4500, category: "furniture", inStock: false, quantity: 0 },
    { name: "Крісло", price: 3200, category: "furniture", inStock: true, quantity: 2 },
    { name: "The Witcher 3", price: 400, category: "games", inStock: false, quantity: 0 },
    { name: "Книга", price: 600, category: "books", inStock: true, quantity: 10 },
    { name: "Клавіатура", price: 2000, category: "electronics", inStock: true, quantity: 7 },
    { name: "The Sims 4", price: 3000, category: "games", inStock: true, quantity: 20 }
];

// 2. Загальна вартість товарів в наявності
const totalStock = products
    .filter(p => p.inStock)
    .map(p => p.price * p.quantity)
    .reduce((acc, curr) => acc + curr, 0);
console.log('Загальна вартість в наявності:', totalStock);

// 3. Назви ігор від найдешевшого до найдорожчого
const cheapGames = products
    .filter(p => p.category === 'games')
    .sort((a, b) => a.price - b.price)
    .map(p => p.name);
console.log('Ігри по зростанню ціни:', cheapGames);

// 4. Кількість товарів по категоріях (reduce)
const cats = products.reduce((acc, p) => {
    if (acc[p.category]) {
        acc[p.category] += 1;
    } else {
        acc[p.category] = 1; // створюємо нову
    }
    return acc;
}, {});
console.log('По категоріях:', cats);

// 5. Сортування студентів (за оцінкою, потім за ім'ям)
const sortedStudents = [...students].sort((a, b) => {
    if (b.grade !== a.grade) {
        return b.grade - a.grade; // Від найвищої до найнижчої
    }
    return a.name.localeCompare(b.name); // За алфавітом, якщо оцінки рівні
});
console.log("Відсортовані студенти:");
sortedStudents.forEach(s => console.log(`${s.grade} - ${s.name}`));


// Завдання 7. Рядки
console.log("\n--- Завдання 7 ---");

const capitalize = (str) => {
    // Беремо першу літеру (індекс 0), решту відрізаємо
    return str[0].toUpperCase() + str.slice(1).toLowerCase();
};

const countWords = (str) => {
    // Розбиваємо по пробілах і відкидаємо пусті рядки
    return str.trim().split(' ').filter(w => w !== '').length;
};

const truncate = (str, maxLength) => {
    if (str.length > maxLength) {
        return str.slice(0, maxLength) + '...';
    }
    return str;
};

function isValidEmail(email) {
    if (!email.includes('@')) return false;
    
    let atPos = email.indexOf('@');
    let lastAtPos = email.lastIndexOf('@');
    
    // Перевіряємо чи @ тільки одна і чи не на самому початку
    if (atPos !== lastAtPos) return false;
    if (atPos === 0) return false;
    
    // Все що після @
    let endPart = email.slice(atPos + 1);
    if (!endPart.includes('.')) return false;
    
    let dotPos = endPart.lastIndexOf('.');
    if (dotPos === 0) return false; // крапка зразу після @
    
    // Перевірка на 2 символи після крапки
    if (endPart.length - dotPos - 1 < 2) return false;
    
    return true;
}

console.log("Email test@gmail.com:", isValidEmail("test@gmail.com"));
console.log("Email bad-email:", isValidEmail("bad-email"));