import { useState, useEffect } from 'react';
import DepartmentManagement from './components/DepartmentManagement';
import Login from './components/Login';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminName, setAdminName] = useState('');

  // 检查本地存储的登录状态
  useEffect(() => {
    const storedLogin = localStorage.getItem('isLoggedIn');
    const storedAdmin = localStorage.getItem('adminName');
    if (storedLogin === 'true' && storedAdmin) {
      setIsLoggedIn(true);
      setAdminName(storedAdmin);
    }
  }, []);

  const handleLogin = (username: string) => {
    setIsLoggedIn(true);
    setAdminName(username);
    // 保存登录状态到本地存储
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('adminName', username);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAdminName('');
    // 清除登录状态
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('adminName');
  };

  return (
    <div className="app">
      {isLoggedIn ? (
        <DepartmentManagement adminName={adminName} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
