import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import './i18n';
import '@fortawesome/fontawesome-free/css/all.min.css';
import LandingPage from './Pages/LandingPage';


function App() {
  return (
    <LanguageProvider>
      <LandingPage />
    </LanguageProvider>
  );
}

export default App;