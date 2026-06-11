import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import RequireAuth from './components/auth/RequireAuth';
import AppLayout from './components/layout/AppLayout';
import Landing from './pages/Landing';
import Questionnaire from './pages/Questionnaire';
import Shortlist from './pages/Shortlist';
import CarDetail from './pages/CarDetail';
import Login from './pages/Login';
import SavedLists from './pages/SavedLists';
import SharedShortlist from './pages/SharedShortlist';
import Profile from './pages/Profile';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import BrowseCars from './pages/BrowseCars';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/browse" element={<BrowseCars />} />
            <Route path="/questionnaire" element={<Questionnaire />} />
            <Route path="/shortlist" element={<Shortlist />} />
            <Route path="/cars/:id" element={<CarDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/share/:token" element={<SharedShortlist />} />
            <Route
              path="/saved"
              element={
                <RequireAuth>
                  <SavedLists />
                </RequireAuth>
              }
            />
            <Route
              path="/profile"
              element={
                <RequireAuth>
                  <Profile />
                </RequireAuth>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
