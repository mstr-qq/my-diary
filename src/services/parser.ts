import {addDays, nextMonday, format} from "date-fns"
import type { ParsedInput, Priority } from "../types"

// Регулярка для тегов: #слово, поддерживает кириллицу и дефисы
const TAG_REGEX = /#([\wа-яё-]+)/gi;

// Регулярка для приоритета: !p1, !high и т.д.
const PRIORITY_REGEX = /!(p[1-3]|high|medium|low)\b/i;

// Регулярка для времени: "в 15:00", "в 15.30", "в 9"
const TIME_REGEX = /\bв\s?(\d{1,2})[:.]?(\d{2})?\b/i;

const DATE_KEYWORDS: Record<string, () => string> = {
  'сегодня': () => format(new Date(), 'yyyy-MM-dd'),
  'завтра': () => format(addDays(new Date(), 1), 'yyyy-MM-dd'),
  'послезавтра': () => format(addDays(new Date(), 2), 'yyyy-MM-dd'),
  'в понедельник': () => format(nextMonday(new Date()), 'yyyy-MM-dd'),
};

export function parseInput (raw: string): ParsedInput {
    let text = raw.trim();
    const result: ParsedInput = {title: '', tags: []};

    const tags = [...text.matchAll(TAG_REGEX)].map(m=> m[1].toLowerCase());
    if (tags.length){
        result.tags = tags;
        text = text.replace(TAG_REGEX, '').trim();
    }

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

    const timeMatch = text.match(TIME_REGEX);
    if (timeMatch) {
        const hh = timeMatch[1].padStart(2, '0');
        const mm = (timeMatch[2] ?? '00').padStart(2, '0');
        result.dueTime = `${hh}:${mm}`;
        text = text.replace(TIME_REGEX, '').trim();
    }

    for (const [keyword, getDate] of Object.entries(DATE_KEYWORDS)) {
        const re = new RegExp(`\\\b${keyword}\\\b`, 'i');
        if (re.test(text)) {
            result.dueDate = getDate();
            text = text.replace(re, '').trim();
            break;
        }
    }

    result.title = text.replace(/\s+/g, ' ').trim();
    return result;
}