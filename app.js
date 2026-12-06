const loadButton = document.querySelector("#load");
const failButton = document.querySelector("#fail");
const resultOutput = document.querySelector("#result");
const loadingText = document.querySelector("#loading");

const names = ["Участник", "Маршрут", "Запасы"];

async function loadData(showError) {
  loadingText.textContent = "Загрузка...";

  const requests = [
    Promise.resolve("Лея, капитан"),
    showError
      ? Promise.reject("Источник недоступен")
      : Promise.resolve("Север"),
    Promise.resolve("Вода и еда")
  ];

  const results = await Promise.allSettled(requests);

  const report = results.map(function (item, index) {
    if (item.status === "fulfilled") {
      return names[index] + ": " + item.value;
    }

    return names[index] + ": ошибка — " + item.reason;
  });

  resultOutput.textContent = report.join("\n");
  loadingText.textContent = "Загрузка завершена.";
}

loadButton.addEventListener("click", function () {
  loadData(false);
});

failButton.addEventListener("click", function () {
  loadData(true);
});