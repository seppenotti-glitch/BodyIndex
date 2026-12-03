import { validateInput, calcBmi, bmiCategory, addToHistory, loadHistory, saveHistory } from "./bmi.js";

const form = document.getElementById("bmi-form");
const heightEl = document.getElementById("height");
const weightEl = document.getElementById("weight");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");
const emptyEl = document.getElementById("history-empty");
const clearBtn = document.getElementById("clear");

let history = loadHistory(localStorage);

function renderHistory() {
  historyEl.innerHTML = "";
  for (const item of history) {
    const li = document.createElement("li");
    li.textContent = `${item.date}: ${item.height} см, ${item.weight} кг - ИМТ ${item.bmi} (${item.category})`;
    historyEl.append(li);
  }
  emptyEl.hidden = history.length > 0;
  clearBtn.disabled = history.length === 0;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const error = validateInput(heightEl.value, weightEl.value);
  if (error) {
    errorEl.textContent = error;
    resultEl.hidden = true;
    return;
  }
  errorEl.textContent = "";
  const bmi = calcBmi(heightEl.value, weightEl.value);
  const category = bmiCategory(bmi);
  resultEl.hidden = false;
  resultEl.dataset.category = category;
  resultEl.innerHTML = "";
  const value = document.createElement("strong");
  value.textContent = `ИМТ: ${bmi}`;
  const label = document.createElement("span");
  label.textContent = category;
  resultEl.append(value, label);

  history = addToHistory(history, {
    date: new Date().toLocaleString("ru-RU"),
    height: Number(heightEl.value),
    weight: Number(weightEl.value),
    bmi,
    category,
  });
  saveHistory(localStorage, history);
  renderHistory();
});

clearBtn.addEventListener("click", () => {
  if (!confirm("Очистить историю расчетов?")) return;
  history = [];
  saveHistory(localStorage, history);
  renderHistory();
});

renderHistory();
