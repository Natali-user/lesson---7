"use strict";
if (confirm('Почати тестування?')) {
    const userMonthNum = parseInt(prompt(`Введіть номер місяця від 1 до 12`, '4'));
    function getMonthName(MonthNumber) {
        switch (MonthNumber) {
            case 1: return 'Січень';
            case 2: return 'Лютий';
            case 3: return 'Березень';
            case 4: return 'Квітень';
            case 5: return 'Травень';
            case 6: return 'Червень';
            case 7: return 'Липень';
            case 8: return 'Серпень';
            case 9: return 'Вересень';
            case 10: return 'Жовтень';
            case 11: return 'Листопад';
            case 12:
                return 'Грудень';
                break;
            default:
                return 'Введіть коректне значення від 1 до 12!';
                break;
        }
    }
    document.write(getMonthName(userMonthNum));
}
