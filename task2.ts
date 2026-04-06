if (confirm('Почати тестування?')) {

// 	Задача 3. Створити окремі функції, які для 4 чисел знаходять:
// 1)суму;
// 2)добуток;
// 3)середнє арифметичне;
// 4)мінімальне значення. 

const num1 = parseInt(prompt(`Введіть перше число`, '1234')!)
const num2 = parseInt(prompt(`Введіть друге число`, '4321')!)
const num3 = parseInt(prompt(`Введіть третє число`, '56')!)
const num4 = parseInt(prompt(`Введіть четверте число`, '65')!)

function getSumNum(num1: number, num2: number, num3: number, num4: number) {
	return num1 + num2 + num3 + num4
}
document.write(`Сума ваших чисел : ${getSumNum(num1, num2, num3, num4)}<br>`)

function getProductNum(num1: number, num2: number, num3: number, num4: number) {
	return num1 * num2 * num3 * num4
}
document.write(`Добуток ваших чисел : ${getProductNum(num1, num2, num3, num4)}<br>`)

function getAvgNum(num1: number, num2: number, num3: number, num4: number) {
	return ((num1 + num2 + num3 + num4) / 4)
}
document.write(`Середнє арифметичне : ${getAvgNum(num1, num2, num3, num4)}<br>`)

function getMinNum(num1: number, num2: number, num3: number, num4: number) {
	return Math.min(num1, num2, num3, num4)
}
document.write(`Mінімальне значення: ${getMinNum(num1, num2, num3, num4)}<br>`)


}