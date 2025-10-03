import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import './i18n';
import '@fortawesome/fontawesome-free/css/all.min.css';
import LandingPage from './Pages/LandingPage';
import LoginPage from './Pages/LoginPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Chat from './Pages/Chat';


function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
