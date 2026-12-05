import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', marginTop: '20vh' }}>
      <h1 style={{ fontSize: 72, fontWeight: 700, color: 'var(--border-color)', marginBottom: 16 }}>404</h1>
      <p style={{ fontSize: 18, color: 'var(--text-muted)', marginBottom: 24 }}>Страница не найдена</p>
      <Link 
        to="/" 
        style={{ 
          color: 'var(--primary-color)', textDecoration: 'none', 
          fontWeight: 600, fontSize: 16 
        }}
      >
        Вернуться на главную
      </Link>
    </div>
  );
}