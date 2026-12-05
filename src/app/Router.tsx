import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TodayPage from '../pages/TodayPage';
import InboxPage from '../pages/InboxPage';
import AllTasksPage from '../pages/AllTasksPage';
import NotFoundPage from '../pages/NotFoundPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import { AppLayout } from '../components/layout/AppLayout';
import ProtectedRoute from './ProtectedRoute';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Публичные страницы */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Защищенные страницы (только для авторизованных) */}
        <Route element={<ProtectedRoute />}>
          {/* Общий Layout для всех внутренних страниц */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<TodayPage />} />
            <Route path="/inbox" element={<InboxPage />} />
            <Route path="/all" element={<AllTasksPage />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}