import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AdminNavbar from './adminnavbar';

export default function Settings({ onNavigate, onLogout, onSwitchRole }) {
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
      <AdminNavbar 
        currentView="settings" 
        onNavigate={onNavigate} 
        onLogout={onLogout} 
        onSwitchRole={onSwitchRole} 
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* --- UPDATED HEADER --- */}
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-8 shrink-0">
          {/* Search Field */}
          <div className="flex items-center space-x-3 w-96 border border-transparent hover:border-gray-300 transition-colors p-1">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search tickets, users, or keywords..." 
              className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:font-roboto placeholder:text-sm placeholder:text-gray-400"
            />
          </div>
          
          {/* Top Actions */}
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

        <main className="p-8 overflow-y-auto">
          <h1 className="text-4xl font-black uppercase tracking-tight mb-8">Settings</h1>
          <p className="text-xs text-gray-500 mb-6 font-roboto">The settings is for only samples, all features are not working</p>

          {/* Profile Section */}
          <section className="bg-white border border-gray-300 p-6 mb-8">
            <h2 className="font-black text-sm uppercase mb-6">Profile Information</h2>
            <div className="grid grid-cols-2 gap-y-6">
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Full Name</p>
                <p className="text-sm font-bold font-roboto">Alexandra Reed</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Email Address</p>
                <p className="text-sm font-roboto">alex@ticketing.io</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Role</p>
                <p className="text-sm flex items-center gap-2 font-bold font-roboto">
                  <span className="w-2 h-2 bg-[#E04D4D] "></span> Administrator
                </p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase font-roboto">Department</p>
                <p className="text-sm font-roboto">IT Operations</p>
              </div>
            </div>
          </section>

          {/* Notifications Section */}
          <section className="bg-white border border-gray-300 p-6 mb-8">
            <h2 className="font-black text-sm uppercase mb-6">Notification Preferences</h2>
            <section className="font-roboto">
            {[
              { id: 'ntf1', label: "New Ticket Created" }, { id: 'ntf2', label: "Ticket Assigned to Me" },
              { id: 'ntf3', label: "Status Changes" }, { id: 'ntf4', label: "Critical Priority Alerts" },
              { id: 'ntf5', label: "Daily Digest" }, { id: 'ntf6', label: "System Maintenance" }
            ].map((pref) => (
              <div key={pref.id} className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-bold">{pref.label}</p>
                  <p className="text-[10px] text-gray-500">Description for {pref.label.toLowerCase()}...</p>
                </div>
                <div onClick={() => handleToggle(pref.id)} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${toggles[pref.id] ? 'bg-black' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${toggles[pref.id] ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            ))}
            </section>
          </section>

          {/* Display Options */}
          <section className="bg-white border border-gray-300 p-6 mb-8">
            <h2 className="font-black text-sm uppercase mb-6">Display Options</h2>
            <section className="font-roboto">
            {[
              { id: 'compact', label: "Compact Table View", desc: "Reduce row height in ticket tables for density" },
              { id: 'activity', label: "Show Activity Preview", desc: "Display recent activity in dashboard sidebar" }
            ].map((opt) => (
              <div key={opt.id} className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-bold">{opt.label}</p>
                  <p className="text-[10px] text-gray-500">{opt.desc}</p>
                </div>
                <div onClick={() => handleToggle(opt.id)} className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${toggles[opt.id] ? 'bg-black' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${toggles[opt.id] ? 'right-1' : 'left-1'}`}></div>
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
                <p className="text-sm font-bold">Demo / Evaluation</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase">Last Updated</p>
                <p className="text-sm font-bold">2024-01-15 06:00 UTC</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase">Session ID</p>
                <p className="text-sm font-bold">DEMO-8X2K-9912</p>
              </div>
            </div>
            </section>
          </section>
        </main>
      </div>
    </div>
  );
}