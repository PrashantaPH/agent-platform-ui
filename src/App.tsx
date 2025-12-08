
import { useState } from 'react';
import { LoginScreen } from './pages/LoginScreen';
import { AdminDashboard } from './pages/AdminDashboard';
import { AgentManagement } from './pages/AgentManagement';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

export type UserRole = 'admin' | 'agent';
export type Screen =
  | 'login'
  | 'admin-dashboard'
  | 'agent-dashboard'
  | 'agent-management'
  | 'commission-rules'
  | 'reports';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [currentAgentId, setCurrentAgentId] = useState<string | null>(null);

  const handleLogin = (role: UserRole, agentId: string) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setCurrentAgentId(agentId || null);
    if (role === 'admin') {
      setCurrentScreen('admin-dashboard');
    } else {
      setCurrentScreen('agent-dashboard');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setIsAuthenticated(false);
    setCurrentAgentId(null);
    setToken(null);
    setCurrentScreen('login');
  };

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  if (currentScreen === 'login') {
    return (
      <>
        <LoginScreen onLogin={handleLogin} />
        <ToastContainer position="top-right" autoClose={3000} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {currentScreen === 'admin-dashboard' && (
        <AdminDashboard onNavigate={handleNavigate} onLogout={handleLogout} />
      )}
      {currentScreen === 'agent-management' && (
        <AgentManagement onNavigate={handleNavigate} onLogout={handleLogout} />
      )}

      {/* Toast container should be globally available */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
