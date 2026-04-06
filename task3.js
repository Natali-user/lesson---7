"use strict";
if (confirm('Почати тестування?')) {
    // Задача 4. Створити функцію, яка для 3 заданих чисел знаходить одночасно декілька результатів: кількість парних, кількість додатних, кількість більших за 100.
    // countEven (парные)
    // countPositive (додатні)
    // countGreater100 (>100)
    const num1 = parseInt(prompt(`Введіть перше число`, '34')); //Задаємо числа
    const num2 = parseInt(prompt(`Введіть друге число`, '21'));
    const num3 = parseInt(prompt(`Введіть третє число`, '156'));
    let countEven = 0; //Лічильники
    let countPositive = 0;
    let countGreater100 = 0;
    function getMathComb(num1, num2, num3) {
        if (num1 % 2 === 0)
            countEven++; //Шукаємо кожне число і додаємо в лічильник
        if (num1 > 0)
            countPositive++;
        if (num1 > 100)
            countGreater100++;
        if (num2 % 2 === 0)
            countEven++;
        if (num2 > 0)
            countPositive++;
        if (num2 > 100)
            countGreater100++;
        if (num3 % 2 === 0)
            countEven++;
        if (num3 > 0)
            countPositive++;
        if (num3 > 100)
            countGreater100++;
        return { countEven, countPositive, countGreater100 }; // Повертаємо результат
    }
    const res = getMathComb(num1, num2, num3); //Викликаємо функцію 
    document.write(`кількість парних : ${countEven}<br>`);
    document.write(`кількість додатних : ${countPositive}<br>`);
    document.write(`кількість більших за 100 : ${countGreater100}<br>`);
}
