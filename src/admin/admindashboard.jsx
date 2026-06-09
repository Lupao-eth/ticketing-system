import React, { useEffect } from 'react';
import AdminNavbar from './adminnavbar';

export default function AdminDashboard({ tickets = [], onNavigateToCreate, onNavigate, onLogout, onSwitchRole }) {
  
  useEffect(() => {
    localStorage.setItem('tickets_data', JSON.stringify(tickets));
  }, [tickets]);

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen font-sans antialiased text-black select-none">
      <AdminNavbar 
        currentView="dashboard" 
        onNavigate={onNavigate} 
        onLogout={onLogout} 
        onSwitchRole={onSwitchRole} 
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Updated Header */}
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-8">
          <div className="flex items-center space-x-3 w-96 border border-transparent hover:border-gray-300 transition-colors p-1 cursor-text">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search tickets, users, or keywords..." 
              className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:font-roboto placeholder:text-sm placeholder:text-gray-400"
            />
          </div>
          <div className="flex items-center space-x-6">
            <button className="relative p-1 text-gray-700 hover:text-black transition-colors focus:outline-none cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#E04D4D]"></span>
            </button>
            <button 
              onClick={onNavigateToCreate}
              className="bg-black hover:bg-neutral-900 text-white font-bold text-xs tracking-widest uppercase py-2 px-4 shadow-[2px_2px_0px_0px_rgba(224,77,77,1)] font-condensed transition-transform active:scale-95 cursor-pointer"
            >
              + New Ticket
            </button>
          </div>
        </header>

        <main className="p-8 space-y-8 overflow-y-auto">
          <div className="space-y-1">
            <h1 className="text-5xl font-bold uppercase tracking-tight">System Overview</h1>
            <p className="text-gray-500 text-sm">The information shown on this page is for demonstration purposes</p>
            <div className="w-12 h-1 bg-[#E04D4D] mt-3"></div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-5 border border-gray-300 bg-white">
            {[
              { label: 'TOTAL TICKETS', val: '1,247', sub: '+12 this week' },
              { label: 'OPEN', val: '89', sub: 'Awaiting assignment' },
              { label: 'IN PROGRESS', val: '34', sub: 'Active resolution', active: true },
              { label: 'RESOLVED', val: '156', sub: 'This month' },
              { label: 'CLOSED', val: '968', sub: 'Historical' }
            ].map((stat, i) => (
              <div key={i} className={`p-6 border-r border-gray-300 last:border-0 ${stat.active ? 'bg-[#E04D4D] text-white' : 'bg-white'}`}>
                <p className="text-[10px] font-bold tracking-widest">{stat.label}</p>
                <h2 className="text-3xl font-bold mt-2">{stat.val}</h2>
                <p className="text-[10px] opacity-70 mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Updated Action Row */}
          <div className="flex space-x-4">
            <button onClick={onNavigateToCreate} className="flex-1 py-3 text-xs font-bold uppercase bg-black text-white hover:bg-neutral-800 transition-all cursor-pointer">
              + Create Ticket
            </button>
            <button onClick={() => onNavigate('tickets')} className="flex-1 py-3 text-xs font-bold uppercase bg-white border border-black text-black hover:bg-gray-50 transition-all cursor-pointer">
              View All Tickets
            </button>
          </div>

          {/* Charts Section with Animation */}
          <div className="grid grid-cols-2 gap-8">
            <div className="border border-gray-300 bg-white p-6">
              <h3 className="font-bold text-sm uppercase mb-6">Ticket Status Overview</h3>
              <div className="flex items-end space-x-4 h-32 border-b border-gray-200">
                <style>{`@keyframes grow { from { transform: scaleY(0); } to { transform: scaleY(1); } } .animate-grow { transform-origin: bottom; animation: grow 1s ease-out forwards; }`}</style>
                <div className="w-12 bg-black h-8 animate-grow hover:h-12 transition-all cursor-pointer"></div>
                <div className="w-12 bg-[#E04D4D] h-4 animate-grow hover:h-8 transition-all cursor-pointer"></div>
                <div className="w-12 bg-gray-300 h-2 animate-grow hover:h-6 transition-all cursor-pointer"></div>
                <div className="w-12 bg-black h-12 animate-grow hover:h-16 transition-all cursor-pointer"></div>
                <div className="w-20 bg-gray-300 h-24 animate-grow hover:h-28 transition-all cursor-pointer"></div>
              </div>
              <div className="flex justify-between text-[10px] font-bold mt-2 text-gray-400 uppercase tracking-widest">
                <span>Open</span><span>In Progress</span><span>Pending</span><span>Resolved</span><span>Closed</span>
              </div>
            </div>

            <div className="border border-gray-300 bg-white p-6">
              <h3 className="font-bold text-sm uppercase mb-6">Priority Distribution</h3>
              <div className="space-y-4">
                {[ { label: 'CRITICAL', w: '30%', val: 23, color: 'bg-[#E04D4D]' },
                   { label: 'HIGH', w: '60%', val: 67, color: 'bg-black' },
                   { label: 'MEDIUM', w: '80%', val: 145, color: 'bg-gray-600' },
                   { label: 'LOW', w: '40%', val: 67, color: 'bg-gray-300' } ].map((p, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <span className="w-16 text-[10px] font-bold">{p.label}</span>
                    <div className="flex-1 h-4 bg-gray-100">
                      <style>{`@keyframes slide { from { transform: scaleX(0); } to { transform: scaleX(1); } } .animate-slide { transform-origin: left; animation: slide 1s ease-out forwards; }`}</style>
                      <div className={`h-full ${p.color} animate-slide transition-all cursor-pointer hover:opacity-80`} style={{ width: p.w }}></div>
                    </div>
                    <span className="text-sm font-bold w-8">{p.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tables and Activity */}
          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2 border border-gray-300 bg-white p-6">
              <h3 className="font-bold text-sm uppercase mb-4">Recent Tickets</h3>
              <table className="w-full text-xs">
                <thead><tr className="text-gray-400 border-b border-gray-200 text-left uppercase"><th className="pb-3">ID</th><th className="pb-3">Title</th><th className="pb-3">Assigned</th><th className="pb-3">Status</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-gray-50 transition-colors cursor-pointer"><td className="py-4 font-bold">#1041</td><td>VPN timeout on macOS</td><td>M. Chen</td><td className="text-[#E04D4D] font-bold">Open</td></tr>
                  <tr className="hover:bg-gray-50 transition-colors cursor-pointer"><td className="py-4 font-bold">#1040</td><td>Printer offline</td><td>Unassigned</td><td className="font-bold">Pending</td></tr>
                  <tr className="hover:bg-gray-50 transition-colors cursor-pointer"><td className="py-4 font-bold">#1039</td><td>Account lockout</td><td>J. Park</td><td className="font-bold">In Progress</td></tr>
                </tbody>
              </table>
            </div>

            <div className="border border-gray-300 bg-white p-6">
              <h3 className="font-bold text-sm uppercase mb-4">Recent Activity</h3>
              <div className="space-y-6">
                <div className="border-l-2 border-[#E04D4D] pl-4 cursor-default"><p className="font-bold text-[10px]">09:31 — Ticket #1042 created</p><p className="text-[10px] text-gray-400">SYSTEM</p></div>
                <div className="border-l-2 border-gray-300 pl-4 cursor-default"><p className="font-bold text-[10px]">09:23 — Ticket #1041 assigned</p><p className="text-[10px] text-gray-400">M. CHEN</p></div>
                <div className="border-l-2 border-gray-300 pl-4 cursor-default"><p className="font-bold text-[10px]">08:45 — Ticket #1040 pending</p><p className="text-[10px] text-gray-400">J. PARK</p></div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="pt-8 border-t border-gray-300 flex justify-between text-[9px] font-bold tracking-widest text-gray-400 uppercase">
            <div>TICKETING SYSTEM V2.41 — DEMO MODE</div>
            <div><span className="w-2 h-2 bg-[#E04D4D] inline-block mr-2"></span>LIVE SIMULATION ACTIVE</div>
          </footer>
        </main>
      </div>
    </div>
  );
}