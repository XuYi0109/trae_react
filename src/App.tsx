import { useState } from 'react'
import DepartmentManagement from './components/DepartmentManagement'
import Login from './components/Login'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [adminUsername, setAdminUsername] = useState('')

  const handleLogin = (username: string) => {
    setIsLoggedIn(true)
    setAdminUsername(username)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setAdminUsername('')
  }

  return (
    <div className="app">
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <DepartmentManagement 
          adminUsername={adminUsername} 
          onLogout={handleLogout} 
        />
      )}
    </div>
  )
}

export default App
