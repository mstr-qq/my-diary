import { addDays, nextMonday, format, isValid, parse } from 'date-fns';
import type { ParsedInput, Priority } from '../types';

// Ищем теги: #слово
const TAG_REGEX = /#([\wа-яё-]+)/gi;

// Ищем приоритет: !p1, !high и т.д.
const PRIORITY_REGEX = /!(p[1-3]|high|medium|low)\b/i;

// Ищем время: "в 15:00", "15:00", "в 9"
const TIME_REGEX = /(?:^|\s)(?:в\s*)?(\d{1,2})[:.](\d{2})(?=\s|$)/i;

// Ищем дату в формате ДД.ММ.ГГГГ или ДД/ММ/ГГГГ
const NUMERIC_DATE_REGEX = /\b(\d{1,2})[./](\d{1,2})[./](\d{4})\b/;

// Ключевые слова дат
const DATE_KEYWORDS: Record<string, () => string> = {
  'сегодня': () => format(new Date(), 'yyyy-MM-dd'),
  'завтра': () => format(addDays(new Date(), 1), 'yyyy-MM-dd'),
  'послезавтра': () => format(addDays(new Date(), 2), 'yyyy-MM-dd'),
  'в понедельник': () => format(nextMonday(new Date()), 'yyyy-MM-dd'),
};

export function parseInput(raw: string): ParsedInput {
  let text = raw.trim();
  const result: ParsedInput = { title: '', tags: [] };

  // 1. Теги
  const tags = [...text.matchAll(TAG_REGEX)].map(m => m[1].toLowerCase());
  if (tags.length) {
    result.tags = tags;
    text = text.replace(TAG_REGEX, '').trim();
  }

  // 2. Приоритет
  const prioMatch = text.match(PRIORITY_REGEX);
  if (prioMatch) {
    const map: Record<string, Priority> = {
      p1: 'high', high: 'high',
      p2: 'medium', medium: 'medium',
      p3: 'low', low: 'low',
    };
    result.priority = map[prioMatch[1].toLowerCase()];
    text = text.replace(PRIORITY_REGEX, '').trim();
  }

  // 3. Время
  const timeMatch = text.match(TIME_REGEX);
  if (timeMatch) {
    const hh = timeMatch[1].padStart(2, '0');
    const mm = timeMatch[2].padStart(2, '0');
    result.dueTime = `${hh}:${mm}`;
    text = text.replace(timeMatch[0], '').trim();
  }

  // 4. Числовая дата (ДД.ММ.ГГГГ)
  const numDateMatch = text.match(NUMERIC_DATE_REGEX);
  if (numDateMatch) {
    const [fullMatch, day, month, year] = numDateMatch;
    // Собираем строку в формате YYYY-MM-DD для нашего стора
    const dateObj = parse(`${day}.${month}.${year}`, 'dd.MM.yyyy', new Date());
    if (isValid(dateObj)) {
      result.dueDate = format(dateObj, 'yyyy-MM-dd');
      text = text.replace(fullMatch, '').trim();
    }
  }

  // 5. Текстовые даты (если числовая не найдена)
  if (!result.dueDate) {
    for (const [keyword, getDate] of Object.entries(DATE_KEYWORDS)) {
      const re = new RegExp(`(^|\\s)${keyword}(\\s|$)`, 'i');
      if (re.test(text)) {
        result.dueDate = getDate();
        text = text.replace(re, ' ').trim();
        break;
      }
    }
  }

  // 6. Всё, что осталось — заголовок
  result.title = text.replace(/\s+/g, ' ').trim();
  return result;
}