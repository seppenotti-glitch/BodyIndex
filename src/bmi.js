// Логика расчета ИМТ. Функции не обращаются к странице,
// поэтому проверяются автотестами в pipeline.

export const LIMITS = { minHeight: 100, maxHeight: 250, minWeight: 20, maxWeight: 300 };
export const HISTORY_KEY = "bodyindex.history";
export const HISTORY_SIZE = 5;

// Проверка введенных данных. Возвращает текст ошибки или null.
export function validateInput(height, weight) {
  const h = Number(height);
  const w = Number(weight);
  if (height === "" || !Number.isFinite(h) || h < LIMITS.minHeight || h > LIMITS.maxHeight)
    return `Введите рост от ${LIMITS.minHeight} до ${LIMITS.maxHeight} см`;
  if (weight === "" || !Number.isFinite(w) || w < LIMITS.minWeight || w > LIMITS.maxWeight)
    return `Введите вес от ${LIMITS.minWeight} до ${LIMITS.maxWeight} кг`;
  return null;
}

// ИМТ = вес (кг) / рост (м)^2, округление до одного знака
export function calcBmi(height, weight) {
  const error = validateInput(height, weight);
  if (error) throw new Error(error);
  const m = Number(height) / 100;
  return Math.round((Number(weight) / (m * m)) * 10) / 10;
}

// Категории по шкале ВОЗ
export function bmiCategory(bmi) {
  if (bmi < 18.5) return "Недостаточный вес";
  if (bmi <= 25) return "Норма";
  if (bmi < 30) return "Избыточный вес";
  return "Ожирение";
}

// Новая запись добавляется в начало, хранится не больше HISTORY_SIZE записей
export function addToHistory(history, entry) {
  return [entry, ...history].slice(0, HISTORY_SIZE);
}

export function loadHistory(storage) {
  try {
    const data = JSON.parse(storage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function saveHistory(storage, history) {
  storage.setItem(HISTORY_KEY, JSON.stringify(history));
}
