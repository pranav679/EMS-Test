import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import App from './App'
import LoginPage from './components/LoginPage'
import PasswordResetPage from './components/PasswordResetPage'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage onLogin={() => {/* optional */}} onForgotPassword={() => {/* optional */}} />} />
        <Route path="/reset" element={<PasswordResetPage onBackToLogin={() => {/* optional */}} />} />
        {/* All other routes render App */}
        <Route path="/*" element={<App />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>
)