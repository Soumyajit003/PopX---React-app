import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full bg-[#f3f4f6] flex items-center justify-center p-0 md:p-4 select-none">
        <div className="w-full max-w-[375px] h-screen md:h-[720px] bg-white md:shadow-[0_8px_30px_rgb(0,0,0,0.06)] md:border md:border-gray-200/60 md:rounded-[32px] flex flex-col relative overflow-hidden">
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
