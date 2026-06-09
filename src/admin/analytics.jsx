import React from 'react';
import AdminNavbar from './adminnavbar';

export default function Analytics({ onNavigate, onLogout, onSwitchRole }) {
  const months = ['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN'];
  const dataPoints = [40, 65, 50, 85, 60, 95, 70];

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen font-sans antialiased text-black select-none">
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slideRight { from { width: 0; } to { width: var(--width); } }
        @keyframes growHeight { from { height: 0; } to { height: var(--height); } }

        .anim-fade { animation: fadeIn 0.8s ease-out forwards; }
        .anim-slide-up { animation: slideUp 0.8s ease-out forwards; }
        .anim-bar-width { animation: slideRight 1s ease-out forwards; width: 0; }
        .anim-bar-height { animation: growHeight 1s ease-out forwards; height: 0; }
      `}</style>
      
      <AdminNavbar 
        currentView="analytics" 
        onNavigate={onNavigate} 
        onLogout={onLogout} 
        onSwitchRole={onSwitchRole} 
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* --- UPDATED HEADER --- */}
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center space-x-3 w-96 border border-transparent hover:border-gray-300 transition-colors p-1">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search tickets, users, or keywords..." 
              className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:text-sm placeholder:text-gray-400" 
            />
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-1 text-gray-700 hover:text-black transition-colors focus:outline-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#E04D4D]"></span>
            </button>
            <button 
              onClick={() => onNavigate('create-ticket')}
              className="bg-black hover:bg-neutral-900 text-white font-bold text-xs tracking-widest uppercase py-2 px-4 shadow-[2px_2px_0px_0px_rgba(224,77,77,1)] font-condensed transition-transform active:scale-95"
            >
              + New Ticket
            </button>
          </div>
        </header>

        <main className="p-4 md:p-8 space-y-6 flex-1 overflow-y-auto">
          <div className="text-left anim-slide-up">
            <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight text-black font-sans">ANALYTICS</h1>
            <p className="text-[11px] font-medium tracking-wide text-gray-400 mt-2 uppercase font-roboto">Displaying simulated metrics and ticket statistics for demonstration purposes.</p>
            <div className="w-12 h-1 bg-[#E04D4D] mt-3"></div>
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-roboto">
            {[
              { label: 'RESOLUTION RATE', val: '94.2%', sub: 'Target: 90%', color: 'bg-white' },
              { label: 'AVG RESOLUTION TIME', val: '4.2 HRS', sub: '↓ 12% from last month', color: 'bg-[#E04D4D] text-white' },
              { label: 'OPEN TICKETS', val: '89', sub: '↓ 8% from last month', color: 'bg-white' },
              { label: 'CUSTOMER SATISFACTION', val: '4.8/5', sub: 'Based on 412 responses', color: 'bg-white' }
            ].map((kpi, i) => (
              <div key={i} className={`p-6 border border-gray-300 ${kpi.color} anim-fade`} style={{ animationDelay: `${i * 100}ms` }}>
                <h3 className="text-[9px] font-black tracking-widest opacity-70 mb-2 font-sans">{kpi.label}</h3>
                <div className="text-3xl font-bold font-condensed">{kpi.val}</div>
                <p className="text-[10px] mt-2 font-mono opacity-80">{kpi.sub}</p>
              </div>
            ))}
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-300 p-6 anim-fade">
              <h2 className="text-xs font-black tracking-widest mb-6 uppercase">Tickets by Category</h2>
              <div className="space-y-4">
                {[
                  { name: 'Hardware', width: '60%' }, { name: 'Software', width: '45%' },
                  { name: 'Network', width: '35%' }, { name: 'Account Access', width: '25%' },
                  { name: 'Security', width: '20%' }, { name: 'General Support', width: '18%' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <span className="w-32 text-[10px] font-bold uppercase">{item.name}</span>
                    <div className="flex-1 h-4 bg-gray-100">
                      <div className="h-full bg-black anim-bar-width" style={{ '--width': item.width, animationDelay: `${i * 100}ms` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-300 p-6 anim-fade" style={{ animationDelay: '200ms' }}>
              <h2 className="text-xs font-black tracking-widest mb-6 uppercase">Tickets by Priority</h2>
              <div className="space-y-4">
                {[
                  { name: 'Critical', width: '20%', bg: 'bg-[#E04D4D]' },
                  { name: 'High', width: '70%', bg: 'bg-black' },
                  { name: 'Medium', width: '90%', bg: 'bg-gray-600' },
                  { name: 'Low', width: '60%', bg: 'bg-gray-300' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <span className="w-20 text-[10px] font-bold uppercase">{item.name}</span>
                    <div className="flex-1 h-4 bg-gray-100">
                      <div className={`h-full ${item.bg} anim-bar-width`} style={{ '--width': item.width, animationDelay: `${i * 100}ms` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white border border-gray-300 p-6 anim-fade" style={{ animationDelay: '400ms' }}>
            <h2 className="text-xs font-black tracking-widest mb-6 uppercase">Monthly Ticket Trends</h2>
            <div className="flex items-end justify-between h-[200px] border-b border-gray-200 pb-2 gap-4">
              {dataPoints.map((h, i) => (
                <div key={i} className="flex flex-col items-center flex-1 group">
                  <div 
                    className="w-full bg-black hover:bg-[#E04D4D] transition-all duration-300 anim-bar-height" 
                    style={{ 
                      '--height': `${h * 2}px`, 
                      animationDelay: `${i * 100}ms` 
                    }}
                  ></div>
                  <span className="text-[9px] font-bold mt-3 text-gray-400 group-hover:text-black">{months[i]}</span>
                </div>
              ))}
            </div>
          </section>

          <footer className="pt-8 pb-4 flex items-center justify-between text-[9px] font-bold tracking-widest text-gray-400 uppercase font-roboto">
            <div>TICKETING SYSTEM V2.41 — DEMO MODE</div>
            <div className="flex items-center space-x-2"><span className="w-2 h-2 bg-[#E04D4D] inline-block"></span><span>LIVE SIMULATION ACTIVE</span></div>
          </footer>
        </main>
      </div>
    </div>
  );
}