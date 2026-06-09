import React, { useState } from 'react';
import StaffNavbar from './staffsidebar';

export default function StaffMyTickets({ tickets = [], onNavigateToCreate, onViewTicket, onNavigate, onLogout, onSwitchRole }) {
  // Local UI filters state tracking
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Clear all drop-down criteria selections
  const handleClearFilters = () => {
    setStatusFilter('');
    setPriorityFilter('');
    setSearchQuery('');
  };

  // Filter application pipeline
  // Note: Staff typically only see their own tickets. 
  // You can add a check like: ticket.createdBy === currentStaffUser
  const filteredTickets = tickets.filter(ticket => {
    const matchStatus = !statusFilter || ticket.status === statusFilter;
    const matchPriority = !priorityFilter || ticket.priority === priorityFilter;
    const matchSearch = !searchQuery || 
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
      
    return matchStatus && matchPriority && matchSearch;
  });

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen font-sans antialiased text-black select-none">
      
      {/* 1. LEFT SIDEBAR */}
      <StaffNavbar 
        currentView="my-tickets" 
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
              placeholder="Search my tickets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:font-roboto placeholder:text-sm placeholder:text-gray-400"
            />
          </div>
          
          <div className="flex items-center space-x-6">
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
            <div className="text-left">
              <h1 className="text-5xl font-bold uppercase tracking-tight text-black m-0 leading-none font-condensed">
                MY TICKETS
              </h1>
              <p className="text-[9px] font-medium tracking-wide text-gray-400 mt-2 font-roboto uppercase">
                Manage and track the status of your active support requests.
              </p>
              <div className="w-12 h-1 bg-[#E04D4D] mt-3"></div>
            </div>

            {/* Filtering Toolbar */}
            <section className="grid grid-cols-1 md:grid-cols-3 border border-black bg-white divide-y md:divide-y-0 md:divide-x divide-black">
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
              <button 
                onClick={handleClearFilters}
                className="bg-[#E04D4D] text-white font-bold text-sm tracking-widest uppercase hover:bg-red-600 transition-colors flex items-center justify-center p-4 cursor-pointer"
              >
                CLEAR FILTERS ✕
              </button>
            </section>

            {/* Tickets Table */}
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
                        <th className="p-4 w-32">Priority</th>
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
                          <td className="p-4 text-left">
                            <div className="inline-flex items-center space-x-1.5 uppercase text-[9px] font-bold font-mono">
                              <span className={`w-2 h-2 ${ticket.pColor || 'bg-gray-400'}`}></span>
                              <span>{ticket.priority}</span>
                            </div>
                          </td>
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
            <div>TICKETING SYSTEM V2.41 — STAFF PORTAL</div>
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