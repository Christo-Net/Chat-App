import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../assets/logo.png';
import { 
  RiChatAiLine, 
  RiFolderUserLine, 
  RiFile4Line, 
  RiBardLine, 
  RiArrowDownFill,
  RiSettings3Line,
  RiUserLine,
  RiLogoutBoxRLine,
  RiMore2Fill
} from 'react-icons/ri';
import { List } from 'lucide-react';

const Chat = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Navigation items - primary ones shown on mobile
  const primaryNavItems = [
    { id: 'chat', icon: RiChatAiLine, label: 'Chat', notification: 3, mobile: true },
    { id: 'contacts', icon: RiFolderUserLine, label: 'Contacts', mobile: true },
  ];

  // Secondary items hidden on mobile, shown when expanded on desktop
  const secondaryNavItems = [
    { id: 'files', icon: RiFile4Line, label: 'Files', mobile: false },
    { id: 'ai', icon: RiBardLine, label: 'AI Assistant', mobile: false },
  ];

  const bottomNavItems = [
    { id: 'settings', icon: RiSettings3Line, label: 'Settings' },
    { id: 'profile', icon: RiUserLine, label: 'Profile' },
  ];

  // All nav items combined
  const allNavItems = [...primaryNavItems, ...secondaryNavItems];

  return (
    <>
    <div className='flex flex-col lg:flex-row'>

        {/* Mobile Overlay */}
        <AnimatePresence>
          {showMobileMenu && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileMenu(false)}
            />
          )}
        </AnimatePresence>

        <motion.div 
          className={`bg-gradient-to-b from-blue-600 to-blue-700 text-white ${
            isExpanded ? 'lg:w-64' : 'lg:w-20'
          } h-16 lg:h-screen flex lg:flex-col transition-all duration-300 ease-in-out relative z-50`}
          initial={false}
          animate={{ width: isExpanded ? '16rem' : '5rem' }}
        >
          {/* Logo Section */}
          <div className='flex items-center justify-between p-4 border-b border-blue-500 w-full min-h-16 flex-shrink-0'>
            <motion.div 
              className='flex items-center gap-3 flex-1'
              animate={{ opacity: isExpanded ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <img 
                className='bg-white rounded-2xl w-10 h-10 lg:w-12 lg:h-12 flex-shrink-0' 
                src={Logo} 
                alt="BYCK Logo" 
              />
              <AnimatePresence>
                {isExpanded && (
                  <motion.span 
                    className='text-lg font-bold hidden lg:block'
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                  >
                    BYCK
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className='lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-400 transition-colors flex-shrink-0'
            >
              <RiMore2Fill className='size-5' />
            </button> 

            {/* Expand/Collapse Button - Desktop only */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className='lg:flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 hover:bg-blue-400 transition-colors p-5 -ml-10 z-90'
            >
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <List className='size-4' />
              </motion.div>
            </button>
          </div>

          {/* Main Navigation */}
          <nav className='flex-1 flex lg:flex-col items-center lg:items-stretch justify-center lg:justify-start lg:py-6 lg:gap-2 w-full overflow-hidden'>
            {/* Primary Navigation - Always visible */}
            <div className='flex lg:flex-col gap-4 lg:gap-3 items-center lg:items-stretch w-full px-2 lg:px-4'>
              {primaryNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative flex items-center lg:justify-start justify-center p-3 lg:px-4 rounded-2xl transition-all duration-200 group flex-shrink-0 ${
                      isActive 
                        ? 'bg-white text-blue-600 shadow-lg' 
                        : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                    } ${item.mobile ? 'flex' : 'hidden lg:flex'}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className='size-6 lg:size-5 flex-shrink-0' />
                    
                    {/* Notification Badge */}
                    {item.notification && (
                      <motion.span 
                        className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        {item.notification}
                      </motion.span>
                    )}

                    {/* Tooltip for collapsed state */}
                    {!isExpanded && (
                      <div className='absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50'>
                        {item.label}
                      </div>
                    )}

                    {/* Label for expanded state */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.span 
                          className='ml-3 font-medium hidden lg:block text-sm'
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}

              {/* Secondary Navigation - Hidden on mobile by default */}
              {secondaryNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative hidden lg:flex items-center lg:justify-start justify-center p-3 lg:px-4 rounded-2xl transition-all duration-200 group ${
                      isActive 
                        ? 'bg-white text-blue-600 shadow-lg' 
                        : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className='size-6 lg:size-5 flex-shrink-0' />

                    {/* Tooltip for collapsed state */}
                    {!isExpanded && (
                      <div className='absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50'>
                        {item.label}
                      </div>
                    )}

                    {/* Label for expanded state */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.span 
                          className='ml-3 font-medium hidden lg:block text-sm'
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </nav>

          {/* Bottom Navigation - Desktop only */}
          <div className='hidden lg:flex flex-col gap-2 p-4 border-t border-blue-500 flex-shrink-0'>
            {bottomNavItems.map((item) => {
              const Icon = item.icon;
              
              return (
                <motion.button
                  key={item.id}
                  className={`flex items-center ${isExpanded ? '' : 'justify-center' } p-3 rounded-2xl text-blue-100 hover:bg-blue-500 hover:text-white transition-all duration-200 group`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className='size-5 flex-shrink-0' />
                  
                  {/* Label for expanded state */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.span 
                        className='ml-3 font-medium text-sm'
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}

            {/* User Profile Section - Desktop only */}
            <div className='relative mt-4 pt-4 border-t border-blue-500'>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className='flex items-center p-2 rounded-2xl text-blue-100 hover:bg-blue-500 transition-all duration-200 w-full group'
              >
                <div className='w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center flex-shrink-0'>
                  <span className='text-sm font-bold'>U</span>
                </div>
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div 
                      className='ml-3 flex-1 text-left min-w-0'
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                    >
                      <p className='text-sm font-medium truncate'>User Name</p>
                      <p className='text-xs text-blue-200'>Online</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {isExpanded && (
                  <RiArrowDownFill 
                    className={`size-4 transition-transform duration-200 flex-shrink-0 ${
                      showUserMenu ? 'rotate-180' : ''
                    }`} 
                  />
                )}
              </button>

              {/* User Dropdown Menu */}
              <AnimatePresence>
                {showUserMenu && isExpanded && (
                  <motion.div
                    className='absolute bottom-full left-0 right-0 mb-2 bg-white rounded-2xl shadow-lg py-2 z-50'
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <button className='flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors text-sm'>
                      <RiUserLine className='size-4 mr-3 flex-shrink-0' />
                      <span className='truncate'>Edit Profile</span>
                    </button>
                    <button className='flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors text-sm'>
                      <RiSettings3Line className='size-4 mr-3 flex-shrink-0' />
                      <span className='truncate'>Settings</span>
                    </button>
                    <div className='border-t my-1'></div>
                    <button className='flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors text-sm'>
                      <RiLogoutBoxRLine className='size-4 mr-3 flex-shrink-0' />
                      <span className='truncate'>Logout</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <AnimatePresence>
            {showMobileMenu && (
              <motion.div
                className="lg:hidden absolute bottom-16 left-2 right-2 bg-white rounded-2xl shadow-xl p-4 z-50"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
              >
                {/* Secondary items in mobile menu */}
                <div className="space-y-2">
                  {secondaryNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setShowMobileMenu(false);
                        }}
                        className={`flex items-center w-full p-3 rounded-xl transition-colors ${
                          isActive 
                            ? 'bg-blue-100 text-blue-600' 
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Icon className="size-5 mr-3" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                  
                  {/* Bottom items in mobile menu */}
                  {bottomNavItems.map((item) => {
                    const Icon = item.icon;
                    
                    return (
                      <button
                        key={item.id}
                        onClick={() => setShowMobileMenu(false)}
                        className="flex items-center w-full p-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <Icon className="size-5 mr-3" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                  
                  {/* User actions in mobile menu */}
                  <div className="border-t pt-2 mt-2">
                    <button className="flex items-center w-full p-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
                      <RiUserLine className="size-5 mr-3" />
                      <span className="font-medium">Edit Profile</span>
                    </button>
                    <button className="flex items-center w-full p-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors">
                      <RiLogoutBoxRLine className="size-5 mr-3" />
                      <span className="font-medium">Logout</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div>
          kqklkldmkl
        </div>
    </div>

    </>
  );
};

export default Chat;