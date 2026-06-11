import { Outlet } from 'react-router-dom';
import AppFooter from './AppFooter';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Outlet />
      <AppFooter />
    </div>
  );
}
