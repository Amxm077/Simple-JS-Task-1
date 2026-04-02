let userName = prompt('Введите имя: ')
console.log(`Ваше имя: ${userName}`);

let userAge = prompt(`Введите возраст: `)
console.log(`Ваш возраст: ${userAge}`);

let taskNum = +prompt('Какую часть задания вы хотите открыть? (1 или 2)')

switch (taskNum) {
    case 1:

        let num1 = +prompt("Введите первое число:")
        let num2 = +prompt("Введите второе число:")

        let ex1 = +prompt(`Первый пример: ${num1} + ${num2} = ...`)
        console.log(`Первый пример: ${num1} + ${num2} = ${num1 + num2}, Ваш ответ: ${ex1}`);

        let ex2 = +prompt(`Второй пример: ${num1} - ${num2} = ...`)
        console.log(`Второй пример: ${num1} - ${num2} = ${num1 - num2}, Ваш ответ: ${ex2}`);

        let ex3 = +prompt(`Третий пример: ${num1} * ${num2} = ...`)
        console.log(`Третий пример: ${num1} * ${num2} = ${num1 * num2}, Ваш ответ: ${ex3}`);

        let ex4 = +prompt(`Четвёртый пример: ${num1} / ${num2} = ...`)
        console.log(`Четвёртый пример: ${num1} / ${num2} = ${num1 / num2}, Ваш ответ: ${ex4}`);

        let ex5 = +prompt(`Пятый пример: ${num1} % ${num2} = ...`)
        console.log(`Пятый пример: ${num1} % ${num2} = ${num1 % num2}, Ваш ответ: ${ex5}`);

        alert('Откройте консоль (F12)')

        break;

    case 2:

        let x = +prompt('Введите 1 число')
        let y = +prompt('Введите 2 число')
        let z = +prompt('Введите 3 число')

        let answer = (x + y + z) / 3

        console.log(`Среднее арифметическое: ${x} + ${y} + ${z} = ${answer}`);

        alert(`Среднее арифметическое: ${x} + ${y} + ${z} = ${answer}`)

        break;

    default: alert('Заданий только 2, вы можете выбрать 1 или 2.'); break;
}

