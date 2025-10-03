import React from 'react';
import { useAppTranslation } from '../hooks/useTranslation';
import Logo from '../assets/logo.png'
import ScrollToTopButton from './ScrollBtn';


const Footer = () => {
  const { t, language, changeLanguage } = useAppTranslation();

  const handleLanguageChange = (e) => {
    const newLanguage = e.target.value;
    changeLanguage(newLanguage);
  };

  return (
    <footer id='Footer' className="bg-gray-900 text-gray-300 py-12 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4 -ml-5" >
                <img src={Logo} alt="logo" className='size-20' />
                <span className="text-2xl font-bold text-white">BYCK</span>
            </div>
            
            
            <div className="pt-4">
              <h3 className="text-white font-semibold mb-3 text-lg">
                {t('footer.getInTouch')}
              </h3>
              <a href="mailto:ifeanyichristopher63@gmail.com" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center space-x-2">
                <span className="far fa-envelope text-lg"></span>
                <span>ifeanyichristopher63@gmail.com</span>
              </a>
              
              <div id='Contact' className="flex space-x-4 mt-6">
                <a href="#" className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <span className="fab fa-twitter text-lg"></span>
                </a>
                <a href="#" className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <span className="fab fa-linkedin text-xl"></span>
                </a>
                <a href="#" className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <span className="fab fa-instagram text-lg"></span>
                </a>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg border-l-4 border-blue-500 pl-3">
              {t('feature.title')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>{t('feature.ai.title')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>{t('feature.notifications')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>{t('feature.video.title')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>{t('feature.status')}</span>
              </li>
            </ul>
          </div>

          {/* Testimonials Section */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg border-l-4 border-purple-500 pl-3">
              {t('testimonials.title')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
                <span>{t('testimonials.customers')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
                <span>{t('testimonials.businessOwners')}</span>
              </li>
            </ul>
            
          </div>

          {/* Language Section */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg border-l-4 border-green-500 pl-3">
              {t('footer.language')}
            </h3>
            
            <div className="mb-6">
              <div className="relative">
                <select 
                  value={language}
                  onChange={handleLanguageChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                  <span className="fas fa-chevron-down"></span>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg">
              <h4 className="text-white font-medium mb-2">{t('newsletter.title')}</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder={t('newsletter.placeholder')}
                  className="flex-grow bg-gray-700 text-white rounded-l-lg py-2 px-4 focus:outline-none w-30"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg px-4 lg:px-2">
                  <span className="fas fa-paper-plane"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>© 2025 BYCK. {t('footer.rightsReserved')}</p>
        </div>
        <ScrollToTopButton />
      </div>
    </footer>
  );
};

export default Footer;