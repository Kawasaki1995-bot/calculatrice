const firstBtn = document.querySelector("#firstNumber");
const secondBtn = document.querySelector("#secondNumber");
const operationBtn = document.querySelectorAll(".op-btn");
const resultat = document.querySelector("#resultText");
operationBtn.forEach((button) => {
  button.addEventListener("click", () => {
    const number1 = Number(firstBtn.value);
    const number2 = Number(secondBtn.value);
    const operation = button.dataset.op;
    let result;
    if (operation === "+") {
      result = number1 + number2;
    }
    if (operation === "-") {
      result = number1 - number2;
    }
    if (operation === "*") {
      result = number1 * number2;
    }
    if (operation === "/") {
      result = number1 / number2;
    }
    resultat.textContent = result;
  });
});
console.log("boutons trouvés :", operationBtn);
