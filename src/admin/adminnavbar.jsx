import React, { useState } from 'react';

export default function AdminNavbar({ currentView = 'dashboard', onNavigate, onLogout, onSwitchRole }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSwitchOpen, setIsSwitchOpen] = useState(false);

  const menuItems = [
    { label: 'DASHBOARD', view: 'dashboard' },
    { label: 'TICKETS', view: 'tickets' },
    { label: 'CREATE TICKET', view: 'create-ticket' },
    { label: 'ANALYTICS', view: 'analytics' },
    { label: 'USERS', view: 'users' },
    { label: 'SETTINGS', view: 'settings' }
  ];

  const roles = ['admin', 'technician', 'staff'];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-[#111111] text-white p-3 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-black transition-all duration-150 active:translate-y-[1px] active:translate-x-[1px] active:shadow-none cursor-pointer flex items-center justify-center"
        aria-label="Toggle Navigation Menu"
      >
        {isOpen ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Dark Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/40 z-40 transition-opacity duration-200"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-[#F4F4F4] border-r border-gray-300 flex flex-col justify-between font-sans select-none transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div>
          {/* Branding Header Area */}
          <div className="p-6 pb-4 pt-20 lg:pt-6">
            <h2 className="text-2xl font-bold uppercase tracking-wide leading-[0.9] text-black m-0 font-oswald">
              Ticketing
            </h2>
            <h2 className="text-2xl font-bold uppercase tracking-wide leading-[0.9] text-[#E04D4D] m-0 mt-0.5 font-oswald">
              System
            </h2>
          </div>

          <div className="w-full h-[1px] bg-gray-300 my-2"></div>

          {/* Navigation List */}
          <nav className="mt-2">
            <ul className="space-y-0">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate(item.view);
                      }
                      setIsOpen(false);
                    }}
                    className={`w-full text-left py-3.5 px-6 text-[13px] font-medium tracking-wider uppercase block font-roboto cursor-pointer transition-all duration-150
                      ${currentView === item.view
                        ? 'bg-[#111111] text-white'
                        : 'text-gray-700 hover:bg-gray-200/60 hover:text-black hover:translate-x-1'
                      }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Profile Footer Section */}
        <div className="border-t border-gray-300 bg-[#F4F4F4]">
          <div className="p-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#111111] flex items-center justify-center border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] flex-shrink-0">
              <span className="text-white text-xs font-bold tracking-tight font-oswald">AD</span>
            </div>
            
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-[#2A75D3] truncate leading-tight font-roboto">
                Alexandra Reed
              </span>
              <span className="text-[11px] font-medium tracking-wider text-gray-500 uppercase mt-0.5 leading-none font-oswald">
                Administrator
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-4 pb-4 flex space-x-2 relative">
            <div className="flex-1 relative">
              <button 
                onClick={() => setIsSwitchOpen(!isSwitchOpen)}
                className="w-full py-1.5 text-[9px] font-black uppercase tracking-widest border border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                Switch
              </button>
              
              {/* Role Dropdown */}
              {isSwitchOpen && (
                <div className="absolute bottom-full left-0 w-full mb-1 bg-white border border-black shadow-lg z-50">
                  {roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => {
                        onSwitchRole(role);
                        setIsSwitchOpen(false);
                      }}
                      className="w-full py-2 px-3 text-[10px] font-bold uppercase tracking-widest text-left hover:bg-gray-100 border-b border-gray-100 last:border-0"
                    >
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <button 
              onClick={onLogout}
              className="flex-1 py-1.5 text-[9px] font-black uppercase tracking-widest border border-black hover:bg-[#E04D4D] hover:border-[#E04D4D] hover:text-white transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}