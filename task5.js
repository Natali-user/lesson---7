"use strict";
if (confirm('Почати тестування?')) {
    // Задача 6. Створити функцію, яка створює таблицю з вказаною кількістю рядків і стовпців (таблиця заповнюється заданим фіксованим повідомленням).
    let rowNum = parseInt(prompt(`Кількість рядків`, '9'));
    let colNum = parseInt(prompt(`Кількість стовпців`, '7'));
    let messageItem = (prompt(`Введіть повідомлення`, 'Hello!'));
    function tableMake(rowNum, colNum, messageItem) {
        document.write('<table border = 2px><tbody>'); //Створюємо таблицю
        for (let i = 1; i <= rowNum; i++) { //Створюємо рядки
            document.write('<tr>');
            for (let j = 1; j <= colNum; j++) { //Створюємо колонки
                document.write(`<td>${messageItem}</td>`); // Заповнюємо клітинки
            }
            document.write('</tr>');
        }
        document.write('</tbody></table>');
    }
    tableMake(rowNum, colNum, messageItem);
}
