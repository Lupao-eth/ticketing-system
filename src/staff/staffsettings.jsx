import React, { useState } from 'react';
import { motion } from 'framer-motion';
import StaffNavbar from './staffsidebar';

export default function StaffSettings({ onNavigate, onLogout, onSwitchRole }) {
  // Toggle state for interactive switches
  const [toggles, setToggles] = useState({
    ntf1: true, ntf2: true, ntf3: true, ntf4: true, ntf5: true, ntf6: true,
    compact: false, activity: false
  });

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen">
      <StaffNavbar 
        currentView="settings" 
        onNavigate={onNavigate} 
        onLogout={onLogout} 
        onSwitchRole={onSwitchRole} 
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* --- HEADER --- */}
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center space-x-3 w-96 border border-transparent hover:border-gray-300 transition-colors p-1">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search settings..." 
              className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:font-roboto placeholder:text-sm placeholder:text-gray-400"
            />
          </div>
          
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('create-ticket')}
              className="bg-black hover:bg-neutral-900 text-white font-bold text-xs tracking-widest uppercase py-2 px-4 shadow-[2px_2px_0px_0px_rgba(224,77,77,1)] font-condensed transition-transform active:scale-95"
            >
              + New Ticket
            </button>
          </div>
        </header>

        <main className="p-8 overflow-y-auto">
          <h1 className="text-4xl font-black uppercase tracking-tight mb-8">Settings</h1>
          <p className="text-xs text-gray-500 mb-6 font-roboto">Manage your personal account preferences and view system information.</p>

          {/* Profile Section */}
          <section className="bg-white border border-gray-300 p-6 mb-8">
            <h2 className="font-black text-sm uppercase mb-6">Profile Information</h2>
            <div className="grid grid-cols-2 gap-y-6">
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Full Name</p>
                <p className="text-sm font-bold font-roboto">Staff Member</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Email Address</p>
                <p className="text-sm font-roboto">staff@ticketing.io</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Role</p>
                <p className="text-sm flex items-center gap-2 font-bold font-roboto">
                  <span className="w-2 h-2 bg-[#4D88E0]"></span> Staff
                </p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Department</p>
                <p className="text-sm font-roboto">General User</p>
              </div>
            </div>
          </section>

          {/* Notifications Section */}
          <section className="bg-white border border-gray-300 p-6 mb-8">
            <h2 className="font-black text-sm uppercase mb-6">Notification Preferences</h2>
            <section className="font-roboto">
            {[
              { id: 'ntf1', label: "New Updates on My Tickets" }, { id: 'ntf2', label: "Ticket Resolution Alerts" },
              { id: 'ntf3', label: "Account Activity" }, { id: 'ntf4', label: "Important Announcements" }
            ].map((pref) => (
              <div key={pref.id} className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-bold">{pref.label}</p>
                  <p className="text-[10px] text-gray-500">Receive notifications for {pref.label.toLowerCase()}.</p>
                </div>
                <div onClick={() => handleToggle(pref.id)} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${toggles[pref.id] ? 'bg-black' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${toggles[pref.id] ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            ))}
            </section>
          </section>

          {/* System Information */}
          <section className="bg-white border border-gray-300 p-6 mb-12">
            <h2 className="font-black text-sm uppercase mb-6">System Information</h2>
            <section className="font-roboto">
            <div className="grid grid-cols-2 gap-y-6">
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase">Version</p>
                <p className="text-sm font-bold">v2.4.1 (Build 20240115.1)</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase">Environment</p>
                <p className="text-sm font-bold">Staff Portal</p>
              </div>
            </div>
            </section>
          </section>
        </main>
      </div>
    </div>
  );
}