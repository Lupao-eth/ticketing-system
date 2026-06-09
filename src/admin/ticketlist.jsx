import React, { useState } from 'react';
import AdminNavbar from './adminnavbar';

export default function TicketsList({ tickets = [], onNavigateToCreate, onViewTicket, onNavigate, onLogout, onSwitchRole }) {
  // Local UI filters state tracking
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Clear all drop-down criteria selections
  const handleClearFilters = () => {
    setStatusFilter('');
    setPriorityFilter('');
    setCategoryFilter('');
    setSearchQuery('');
  };

  // Filter application pipeline matching the user selections and search
  const filteredTickets = tickets.filter(ticket => {
    const matchStatus = !statusFilter || ticket.status === statusFilter;
    const matchPriority = !priorityFilter || ticket.priority === priorityFilter;
    const matchCategory = !categoryFilter || ticket.category === categoryFilter;
    const matchSearch = !searchQuery || 
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
      
    return matchStatus && matchPriority && matchCategory && matchSearch;
  });

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen font-sans antialiased text-black select-none">
      
      {/* 1. LEFT SIDEBAR */}
      <AdminNavbar 
        currentView="tickets" 
        onNavigate={onNavigate} 
        onLogout={onLogout} 
        onSwitchRole={onSwitchRole} 
      />

      {/* 2. RIGHT CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Control Bar */}
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-8">
          <div className="flex items-center space-x-3 w-96">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search tickets, users, or keywords..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:font-roboto placeholder:text-sm placeholder:text-gray-400"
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
              onClick={onNavigateToCreate}
              className="bg-black hover:bg-neutral-900 text-white font-bold text-xs tracking-widest uppercase py-2 px-4 shadow-[2px_2px_0px_0px_rgba(224,77,77,1)] font-condensed transition-transform active:scale-95"
            >
              + New Ticket
            </button>
          </div>
        </header>

        {/* Core View Scroll Wrapper */}
        <main className="p-8 space-y-6 flex-1 overflow-y-auto flex flex-col justify-between">
          
          <div className="space-y-6 flex-1 flex flex-col">
            {/* Headers Area */}
            <div className="text-left">
              <h1 className="text-5xl font-bold uppercase tracking-tight text-black m-0 leading-none font-condensed">
                ALL TICKETS
              </h1>
              <p className="text-[9px] font-medium tracking-wide text-gray-400 mt-2 font-roboto uppercase">
                Click or view your submitted tickets or create a new request.
              </p>
              <div className="w-12 h-1 bg-[#E04D4D] mt-3"></div>
            </div>

            {/* Brutalist Operations Filtering Toolbar Grid Layout */}
            <section className="grid grid-cols-1 md:grid-cols-4 border border-black bg-white divide-y md:divide-y-0 md:divide-x divide-black">
              <div className="p-3 text-left flex flex-col justify-between bg-white">
                <label className="text-[9px] font-black tracking-widest text-gray-400 uppercase font-mono block mb-0.5">STATUS</label>
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-black focus:outline-none font-roboto appearance-none cursor-pointer"
                >
                  <option value="">All Statuses</option>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <div className="p-3 text-left flex flex-col justify-between bg-white">
                <label className="text-[9px] font-black tracking-widest text-gray-400 uppercase font-mono block mb-0.5">PRIORITY</label>
                <select 
                  value={priorityFilter} 
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-black focus:outline-none font-roboto appearance-none cursor-pointer"
                >
                  <option value="">All Priorities</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="p-3 text-left flex flex-col justify-between bg-white">
                <label className="text-[9px] font-black tracking-widest text-gray-400 uppercase font-mono block mb-0.5">CATEGORY</label>
                <select 
                  value={categoryFilter} 
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-black focus:outline-none font-roboto appearance-none cursor-pointer"
                >
                  <option value="">All Categories</option>
                  <option value="Network">Network</option>
                  <option value="Hardware">Hardware</option>
                  <option value="Account Access">Account Access</option>
                  <option value="General">General</option>
                </select>
              </div>
              <button 
                onClick={handleClearFilters}
                className="bg-[#E04D4D] text-white font-bold text-sm tracking-widest uppercase hover:bg-red-600 transition-colors flex items-center justify-center p-4 cursor-pointer"
              >
                ✕
              </button>
            </section>

            {/* Main Content Layout Conditional Switcher */}
            {filteredTickets.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-20 text-center">
                <h2 className="text-[140px] font-bold text-gray-300 leading-none tracking-tighter font-condensed select-none">
                  000
                </h2>
                <h3 className="text-2xl font-bold uppercase tracking-wide text-black mt-2 font-condensed">
                  NO TICKETS FOUND
                </h3>
              </div>
            ) : (
              <div className="bg-white border border-gray-300 flex-1 flex flex-col justify-between">
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black text-[10px] font-black tracking-widest text-gray-400 uppercase font-mono bg-white">
                        <th className="p-4 w-20">Id</th>
                        <th className="p-4">Title</th>
                        <th className="p-4 w-32">Category</th>
                        <th className="p-4 w-32">Priority</th>
                        <th className="p-4 w-36">Assigned</th>
                        <th className="p-4 w-32">Status</th>
                        <th className="p-4 w-36">Created</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-xs font-medium text-gray-800 font-roboto">
                      {filteredTickets.map((ticket, index) => (
                        <tr 
                          key={ticket.id || index} 
                          onClick={() => onViewTicket && onViewTicket(ticket)}
                          className="hover:bg-gray-50/80 transition-colors cursor-pointer"
                        >
                          <td className="p-4 font-mono text-gray-400">{ticket.id}</td>
                          <td className="p-4 font-bold text-gray-900 text-left">{ticket.title}</td>
                          <td className="p-4 text-gray-500 text-left">{ticket.category}</td>
                          <td className="p-4 text-left">
                            <div className="inline-flex items-center space-x-1.5 uppercase text-[9px] font-bold font-mono">
                              <span className={`w-2 h-2 ${ticket.pColor || 'bg-gray-400'}`}></span>
                              <span>{ticket.priority}</span>
                            </div>
                          </td>
                          <td className="p-4 text-gray-600 text-left">{ticket.assigned}</td>
                          <td className="p-4 text-left">
                            <div className="inline-flex items-center space-x-1.5 uppercase text-[9px] font-bold font-mono">
                              <span className={`w-2 h-2 ${ticket.sColor || 'bg-neutral-800'}`}></span>
                              <span>{ticket.status}</span>
                            </div>
                          </td>
                          <td className="p-4 font-mono text-gray-400 text-[11px] text-left">{ticket.created}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <footer className="mt-12 pt-4 border-t border-gray-300 flex items-center justify-between text-[9px] font-bold tracking-widest text-gray-400 uppercase font-roboto">
            <div>TICKETING SYSTEM V2.41 — DEMO MODE</div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#E04D4D] inline-block"></span>
              <span>LIVE SIMULATION ACTIVE</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}