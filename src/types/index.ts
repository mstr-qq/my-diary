// Приоритет задачи: низкий, средний, высокий
export type Priority = 'low' | 'medium' | 'high';

// Статус задачи: в инбоксе, активна, выполнена, в архиве
export type TaskStatus = 'inbox' | 'active' | 'done' | 'archived';

// Основная модель задачи
export interface Task {
  id: string;           // уникальный идентификатор (crypto.randomUUID)
  title: string;        // текст задачи
  notes?: string;       // дополнительные заметки (опционально)
  status: TaskStatus;   // текущий статус
  priority: Priority; // приоритет
  description?: string;
  tags: string[];       // теги без решётки, например ["семья", "работа"]
  dueDate?: string;     // дата в формате ISO "2025-12-06"
  dueTime?: string;     // время "15:00"
  createdAt: string;    // ISO-строка создания
  updatedAt: string;    // ISO-строка последнего изменения
  completedAt?: string; // ISO-строка выполнения (если выполнена)
}

// Результат работы парсера быстрого ввода
export interface ParsedInput {
  title: string;
  dueDate?: string;
  dueTime?: string;
  tags: string[];
  priority?: Priority;
}

// Пользователь (пригодится позже, когда подключим авторизацию)
export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Note {
  id: string;
  content: string;
  date: string; // YYYY-MM-DD
  createdAt: string;
}