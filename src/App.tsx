import { useState } from 'react';
import { useTasksStore } from './store/tasksStore';
import type { Priority } from './types';

// Конфиг для цветов и подписей, чтобы не хардкодить в JSX
const PRIORITY_CONFIG: Record<Priority, { label: string, color: string }> = {
  low: { label: 'Низкий', color: '#10b981' },    // зелёный
  medium: { label: 'Средний', color: '#f59e0b' }, // жёлтый
  high: { label: 'Высокий', color: '#ef4444' },   // красный
};

function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasksStore();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleAdd = () => {
    if (title.trim()) {
      addTask({ title: title.trim(), tags: [], priority });
      setTitle('');
      // Оставляем выбранный приоритет, чтобы можно было добавить несколько задач подряд с одним приоритетом
    }
  };

  // Кнопка меняет приоритет по кругу: medium -> high -> low -> medium
  const cyclePriority = () => {
    setPriority(prev => 
      prev === 'medium' ? 'high' : 
      prev === 'high' ? 'low' : 'medium'
    );
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Мой ежедневник</h1>

      <div style={{ marginBottom: 20, display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Новая задача..."
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          style={{ padding: 8, flex: 1 }}
        />
        
        {/* Кнопка-переключатель приоритета */}
        <button 
          onClick={cyclePriority}
          style={{
            padding: '8px 12px',
            backgroundColor: PRIORITY_CONFIG[priority].color,
            color: 'white',
            border: 'none',
            borderRadius: 20, // скруглённые углы
            cursor: 'pointer',
            fontSize: 14,
            fontWeight: 'bold',
            transition: 'background-color 0.2s'
          }}
          title="Нажми, чтобы сменить приоритет"
        >
          {PRIORITY_CONFIG[priority].label}
        </button>

        <button onClick={handleAdd} style={{ padding: 8 }}>
          Добавить
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li key={task.id} style={{ margin: '8px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span 
              style={{
                width: 12, height: 12, borderRadius: '50%',
                backgroundColor: PRIORITY_CONFIG[task.priority].color,
              }}
              title={`Приоритет: ${PRIORITY_CONFIG[task.priority].label}`}
            />

            <input
              type="checkbox"
              checked={task.status === 'done'}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{ textDecoration: task.status === 'done' ? 'line-through' : 'none', flex: 1 }}>
              {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;