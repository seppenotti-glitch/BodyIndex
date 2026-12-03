import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateInput, calcBmi, bmiCategory, addToHistory, loadHistory, saveHistory } from "../src/bmi.js";

function fakeStorage() {
  const data = {};
  return { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = String(v); } };
}

describe("Расчет ИМТ (US-1)", () => {
  it("180 см и 75 кг дают ИМТ 23.1", () => {
    assert.equal(calcBmi(180, 75), 23.1);
  });
  it("170 см и 90 кг дают ИМТ 31.1", () => {
    assert.equal(calcBmi(170, 90), 31.1);
  });
});

describe("Проверка данных (US-2)", () => {
  it("пустые и нечисловые значения отклоняются", () => {
    assert.equal(validateInput("", 70), "Введите рост от 100 до 250 см");
    assert.equal(validateInput(175, "abc"), "Введите вес от 20 до 300 кг");
    assert.throws(() => calcBmi("", ""));
  });
  it("граничные значения роста: 100 и 250 принимаются, 99 и 251 нет", () => {
    assert.equal(validateInput(100, 70), null);
    assert.equal(validateInput(250, 70), null);
    assert.notEqual(validateInput(99, 70), null);
    assert.notEqual(validateInput(251, 70), null);
  });
});

describe("Категории ИМТ (US-3)", () => {
  it("границы категорий 18.5, 25 и 30", () => {
    assert.equal(bmiCategory(18.4), "Недостаточный вес");
    assert.equal(bmiCategory(18.5), "Норма");
    assert.equal(bmiCategory(24.9), "Норма");
    assert.equal(bmiCategory(25), "Избыточный вес");
    assert.equal(bmiCategory(30), "Ожирение");
  });
});

describe("История (US-4, US-5)", () => {
  it("хранится не больше 5 записей, новая запись первая", () => {
    let h = [];
    for (let i = 1; i <= 6; i++) h = addToHistory(h, { bmi: i });
    assert.equal(h.length, 5);
    assert.equal(h[0].bmi, 6);
  });
  it("история сохраняется, загружается и очищается", () => {
    const s = fakeStorage();
    saveHistory(s, [{ bmi: 22 }]);
    assert.deepEqual(loadHistory(s), [{ bmi: 22 }]);
    saveHistory(s, []);
    assert.deepEqual(loadHistory(s), []);
  });
});
