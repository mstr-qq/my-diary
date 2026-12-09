import { addDays, nextMonday, nextTuesday, nextWednesday, nextThursday, nextFriday, nextSaturday, nextSunday, format, isValid, parse } from 'date-fns';
import type { ParsedInput, Priority } from '../types';

const TAG_REGEX = /#([\wа-яё-]+)/gi;

// Приоритеты: !p1, !high, а также просто "!", "!!", "!!!"
const PRIORITY_REGEX = /(!p[1-3]|!high|!medium|!low|!(?=\s|$)|!!|!!!)\b/i;

// Диапазон времени: "9:50-15:20", "09:50 - 15:20", "с 10 до 12"
const TIME_RANGE_REGEX = /(?:с\s*)?(\d{1,2})(?:[:.](\d{2}))?\s*(?:-|до)\s*(\d{1,2})(?:[:.](\d{2}))?\b/i;

// Одиночное время: "в 15:00", "15.30"
const TIME_SINGLE_REGEX = /(?:^|\s)(?:в\s*)?(\d{1,2})[:.](\d{2})(?=\s|$)/i;

// Числовая дата: ДД.ММ.ГГГГ
const NUMERIC_DATE_REGEX = /\b(\d{1,2})[./](\d{1,2})[./](\d{4})\b/;

// "Через N дней"
const RELATIVE_DATE_REGEX = /через\s+(\d+)\s+(день|дня|дней)/i;

// Дни недели
const WEEKDAYS: Record<string, () => string> = {
  'понедельник': () => format(nextMonday(new Date()), 'yyyy-MM-dd'),
  'вторник': () => format(nextTuesday(new Date()), 'yyyy-MM-dd'),
  'среда': () => format(nextWednesday(new Date()), 'yyyy-MM-dd'),
  'среду': () => format(nextWednesday(new Date()), 'yyyy-MM-dd'),
  'четверг': () => format(nextThursday(new Date()), 'yyyy-MM-dd'),
  'пятница': () => format(nextFriday(new Date()), 'yyyy-MM-dd'),
  'пятницу': () => format(nextFriday(new Date()), 'yyyy-MM-dd'),
  'суббота': () => format(nextSaturday(new Date()), 'yyyy-MM-dd'),
  'субботу': () => format(nextSaturday(new Date()), 'yyyy-MM-dd'),
  'воскресенье': () => format(nextSunday(new Date()), 'yyyy-MM-dd'),
};

const DATE_KEYWORDS: Record<string, () => string> = {
  'сегодня': () => format(new Date(), 'yyyy-MM-dd'),
  'завтра': () => format(addDays(new Date(), 1), 'yyyy-MM-dd'),
  'послезавтра': () => format(addDays(new Date(), 2), 'yyyy-MM-dd'),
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

  // 2. Приоритет (!!, !!! или !p1)
  const prioMatch = text.match(PRIORITY_REGEX);
  if (prioMatch) {
    const pStr = prioMatch[1].toLowerCase();
    if (pStr === 'p1' || pStr === 'high' || pStr === '!!!') result.priority = 'high';
    else if (pStr === 'p2' || pStr === 'medium' || pStr === '!!') result.priority = 'medium';
    else if (pStr === 'p3' || pStr === 'low' || pStr === '!') result.priority = 'low';
    text = text.replace(PRIORITY_REGEX, '').trim();
  }

  // 3. Время (сначала ищем диапазон)
  const rangeMatch = text.match(TIME_RANGE_REGEX);
  if (rangeMatch) {
    const startH = rangeMatch[1].padStart(2, '0');
    const startM = (rangeMatch[2] || '00').padStart(2, '0');
    const endH = rangeMatch[3].padStart(2, '0');
    const endM = (rangeMatch[4] || '00').padStart(2, '0');
    result.dueTime = `${startH}:${startM}-${endH}:${endM}`;
    text = text.replace(rangeMatch[0], '').trim();
  } else {
    // Если диапазона нет, ищем одиночное время
    const timeMatch = text.match(TIME_SINGLE_REGEX);
    if (timeMatch) {
      const hh = timeMatch[1].padStart(2, '0');
      const mm = timeMatch[2].padStart(2, '0');
      result.dueTime = `${hh}:${mm}`;
      text = text.replace(timeMatch[0], '').trim();
    }
  }

  // 4. Даты (числовая, "через N дней", дни недели, ключевые слова)
  const numDateMatch = text.match(NUMERIC_DATE_REGEX);
  const relativeDateMatch = text.match(RELATIVE_DATE_REGEX);

  if (numDateMatch) {
    const [fullMatch, day, month, year] = numDateMatch;
    const dateObj = parse(`${day}.${month}.${year}`, 'dd.MM.yyyy', new Date());
    if (isValid(dateObj)) {
      result.dueDate = format(dateObj, 'yyyy-MM-dd');
      text = text.replace(fullMatch, '').trim();
    }
  } else if (relativeDateMatch) {
    const days = parseInt(relativeDateMatch[1], 10);
    result.dueDate = format(addDays(new Date(), days), 'yyyy-MM-dd');
    text = text.replace(relativeDateMatch[0], '').trim();
  } else {
    // Ищем ключевые слова (сегодня, завтра)
    let foundKeyword = false;
    for (const [keyword, getDate] of Object.entries(DATE_KEYWORDS)) {
      if (new RegExp(`(^|\\s)${keyword}(\\s|$)`, 'i').test(text)) {
        result.dueDate = getDate();
        text = text.replace(new RegExp(`(^|\\s)${keyword}(\\s|$)`, 'i'), ' ').trim();
        foundKeyword = true;
        break;
      }
    }
    
    // Ищем дни недели (если не нашли ключевые слова)
    if (!foundKeyword) {
      for (const [dayName, getDate] of Object.entries(WEEKDAYS)) {
        if (new RegExp(`(^|\\s)(в\\s+)?${dayName}(\\s|$)`, 'i').test(text)) {
          result.dueDate = getDate();
          text = text.replace(new RegExp(`(^|\\s)(в\\s+)?${dayName}(\\s|$)`, 'i'), ' ').trim();
          break;
        }
      }
    }
  }

  result.title = text.replace(/\s+/g, ' ').trim();
  return result;
}