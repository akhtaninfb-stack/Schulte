const grid = document.getElementById("grid");
const targetEl = document.getElementById("target");
const timerEl = document.getElementById("timer");

let currentNumber = 1;
let gameStarted = false;
let startTime;
let timerInterval;

// Массив чисел 1-25
const numbers = Array.from({ length: 25 }, (_, i) => i + 1);

// Перемешивание
numbers.sort(() => Math.random() - 0.5);

// Создание клеток
numbers.forEach(num => {

    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = num;

    cell.addEventListener("click", () => {

        if (num === currentNumber) {

            if (!gameStarted) {

                gameStarted = true;
                startTime = Date.now();

                timerInterval = setInterval(() => {

                    const elapsed =
                        (Date.now() - startTime) / 1000;

                    timerEl.textContent =
                        elapsed.toFixed(2);

                }, 10);
            }

            // Зеленая вспышка
            cell.classList.remove("flash-green");
            void cell.offsetWidth;
            cell.classList.add("flash-green");

            currentNumber++;

            if (currentNumber <= 25) {

                targetEl.textContent = currentNumber;

            } else {

                clearInterval(timerInterval);

                const finalTime =
                    ((Date.now() - startTime) / 1000)
                    .toFixed(2);

                targetEl.textContent = "Готово!";

                setTimeout(() => {

                    alert(
                        "Поздравляем!\nВаше время: " +
                        finalTime +
                        " сек"
                    );

                }, 100);
            }

        } else {

            // Красная вспышка
            cell.classList.remove("flash-red");
            void cell.offsetWidth;
            cell.classList.add("flash-red");
        }
    });

    grid.appendChild(cell);
});