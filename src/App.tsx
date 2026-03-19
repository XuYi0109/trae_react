import { useState, useEffect } from 'react'
import DepartmentManagement from './components/DepartmentManagement'
import Login from './components/Login'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [adminName, setAdminName] = useState('')

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn')
    const savedAdmin = localStorage.getItem('adminName')
    if (loggedIn === 'true' && savedAdmin) {
      setIsLoggedIn(true)
      setAdminName(savedAdmin)
    }
  }, [])

  const handleLogin = (username: string) => {
    setIsLoggedIn(true)
    setAdminName(username)
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('adminName', username)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setAdminName('')
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('adminName')
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <div className="admin-bar">
        <div className="admin-info">
          <span className="admin-icon">👤</span>
          <span className="admin-name">管理员: {adminName}</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          退出登录
        </button>
      </div>
      <DepartmentManagement />
    </div>
  )
}

export default App
