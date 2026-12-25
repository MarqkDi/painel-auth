import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import './styles/main.css';

function getPage(page: string | undefined): ReactNode {
  switch (page) {
    case 'login':
      return <LoginPage />;
    case 'register':
      return <RegisterPage />;
    case 'dashboard':
      return <DashboardPage />;
    default:
      throw new Error(`Página desconhecida: ${page ?? '(não informada)'}`);
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('O elemento raiz #root não foi encontrado no HTML.');
}

createRoot(rootElement).render(
  <StrictMode>{getPage(document.body.dataset.page)}</StrictMode>,
);
