import React, { useState, useEffect } from 'react';
import TutorialModal from './TutorialModal';

export default function Login({ onAuthenticate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentRole, setCurrentRole] = useState(null);
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the tutorial in this session
    const hasSeenTutorial = sessionStorage.getItem('hasSeenTutorial');
    if (!hasSeenTutorial) {
      setShowTutorial(true);
    }
  }, []);

  const handleCloseTutorial = () => {
    setShowTutorial(false);
    sessionStorage.setItem('hasSeenTutorial', 'true');
  };

  // Sample credentials for the portfolio demo simulation
  const handleRoleSelect = (role) => {
    const credentials = {
      admin: { email: 'admin@enterprise.com', password: '••••••••' },
      technician: { email: 'tech@enterprise.com', password: '••••••••' },
      staff: { email: 'staff@enterprise.com', password: '••••••••' },
    };

    setCurrentRole(role);
    setEmail(credentials[role].email);
    setPassword(credentials[role].password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Authenticating as:', { email, password, role: currentRole });
    
    // Pass the role back to the parent component
    if (onAuthenticate) {
      onAuthenticate(currentRole || 'admin');
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F4F4F4] text-black font-sans flex flex-col justify-between p-6 md:p-12 overflow-hidden select-none">
      
      {/* Tutorial Modal */}
      <TutorialModal 
        isOpen={showTutorial} 
        onClose={handleCloseTutorial} 
      />
      
      {/* Top / Main Body Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-8 lg:mt-0">
        
        {/* Left Side: Bold Brutalist Branding */}
        <div className="lg:col-span-8 flex flex-col justify-center">
          <h1 className="text-[12vw] lg:text-[9.5rem] font-black leading-[0.85] tracking-tight uppercase text-black font-sans m-0">
            Ticketing
          </h1>
          <h1 className="text-[12vw] lg:text-[9.5rem] font-black leading-[0.85] tracking-tight uppercase text-[#E04D4D] font-sans m-0 mt-2">
            System
          </h1>
          
          <div className="w-24 h-[4px] bg-black mt-8 mb-4"></div>
          
          <p className="text-xs tracking-[0.2em] uppercase text-gray-500 font-medium font-roboto">
            Enterprise IT Help Desk Platform
          </p>
          <p className="text-xs tracking-[0.2em] uppercase text-gray-400 font-medium mt-1 font-roboto">
            — Demo Environment
          </p>
        </div>

        {/* Right Side: Authentication Panel */}
        <div className="lg:col-span-4 flex flex-col items-end w-full max-w-sm justify-self-end">
          
          {/* Quick Demo Access Roles */}
          <div className="w-full mb-3">
            <span className="text-[10px] tracking-[0.15em] uppercase text-gray-400 block mb-2 text-right font-semibold font-roboto">
              Demo Access — Select Role
            </span>
            <div className="grid grid-cols-3 border border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <button 
                type="button"
                onClick={() => handleRoleSelect('admin')}
                className={`py-2.5 text-xs font-black uppercase border-r border-black hover:bg-black hover:text-white transition-all duration-100 cursor-pointer active:bg-neutral-900 ${currentRole === 'admin' ? 'bg-black text-white' : ''}`}
              >
                Admin
              </button>
              <button 
                type="button"
                onClick={() => handleRoleSelect('technician')}
                className={`py-2.5 text-xs font-black uppercase border-r border-black hover:bg-black hover:text-white transition-all duration-100 cursor-pointer active:bg-neutral-900 ${currentRole === 'technician' ? 'bg-black text-white' : ''}`}
              >
                Tech
              </button>
              <button 
                type="button"
                onClick={() => handleRoleSelect('staff')}
                className={`py-2.5 text-xs font-black uppercase hover:bg-black hover:text-white transition-all duration-100 cursor-pointer active:bg-neutral-900 ${currentRole === 'staff' ? 'bg-black text-white' : ''}`}
              >
                Staff
              </button>
            </div>
          </div>

          {/* Core Sign In Box */}
          <div className="w-full bg-[#FAFAFA] border border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
            <h2 className="text-xl font-black uppercase tracking-wide mb-8 text-black">
              Sign In
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-gray-400 font-bold mb-1 font-roboto">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-black focus:border-[#E04D4D] py-2 text-sm focus:outline-none placeholder-gray-300 font-medium tracking-wide font-roboto placeholder:font-roboto cursor-text transition-colors duration-150"
                  required
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-gray-400 font-bold mb-1 font-roboto">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent border-b border-black focus:border-[#E04D4D] py-2 text-sm focus:outline-none placeholder-gray-300 font-medium tracking-widest font-roboto placeholder:font-roboto cursor-text transition-colors duration-150"
                  required
                />
              </div>

              {/* Action Button */}
              <div className="relative pt-4">
                <button
                  type="submit"
                  className="w-full bg-[#111111] hover:bg-black text-white py-3.5 px-4 font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 border border-black transition-all duration-75 cursor-pointer shadow-[3px_3px_0px_0px_rgba(224,77,77,1)] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none"
                >
                  <span>→</span>
                  <span>Authenticate</span>
                </button>
              </div>
            </form>

            <p className="text-[9px] tracking-wide text-gray-400 text-center mt-6 font-roboto">
              Demo credentials pre-filled for evaluation
            </p>
          </div>

        </div>
      </div>

      {/* Footer Meta Row */}
      <footer className="w-full flex justify-between items-center text-[10px] tracking-widest text-gray-400 uppercase font-medium mt-12 pt-4 border-t border-gray-200 font-roboto">
        <div>TICKETINGSYSTEM V2.4.1</div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 bg-[#E04D4D] inline-block animate-pulse"></span>
          <span>Demo Mode</span>
        </div>
      </footer>

    </div>
  );
}