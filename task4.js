"use strict";
if (confirm('Почати тестування?')) {
    // Задача 5. Створити окремі функції, які переводять:
    // Сантиметри у дюйми;
    // Кілограми у фунти;
    // Кілометри у милі.
    const valueСm = parseInt(prompt(`Сантиметри`, '100'));
    const valueKg = parseInt(prompt(`Кілограм`, '50'));
    const valueMl = parseInt(prompt(`Сантиметри`, '100'));
    let counterCm = 0;
    let counterKg = 0;
    let counterMl = 0;
    function getConvectorInch(valueСm) {
        counterCm = (valueСm / 2.54); //Переводимо в дюйми
        return counterCm;
    }
    getConvectorInch(valueСm);
    document.write(`${counterCm.toFixed(2)} дюймів.<br>`);
    function getconvectorIb(valueKg) {
        counterKg = (valueKg * 2.2); // Переводимо у фунти
        return counterKg;
    }
    getconvectorIb(valueKg);
    document.write(`${counterKg.toFixed(3)} фунтів.<br>`);
    function getconvectorMl(valueMl) {
        counterMl = (valueMl * 1.61); // Переводимо  у милі.
        return counterMl;
    }
    getconvectorMl(valueMl);
    document.write(`${counterMl.toFixed(2)} милі.<br>`);
}
