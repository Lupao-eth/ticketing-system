import React, { useState, useEffect } from 'react';
import AdminNavbar from './adminnavbar';

export default function TicketOpen({ ticket, onBack, onNavigate, onLogout, onSwitchRole }) {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [currentStatus, setCurrentStatus] = useState(ticket.status);
  const [assignedTo, setAssignedTo] = useState(ticket.assigned || 'Unassigned');
  const [userRole, setUserRole] = useState('Admin');

  useEffect(() => {
    const savedComments = JSON.parse(localStorage.getItem(`comments_${ticket.id}`) || '[]');
    setComments(savedComments);
    setCurrentStatus(ticket.status);
    setAssignedTo(ticket.assigned || 'Unassigned');
  }, [ticket]);

  useEffect(() => {
    const allTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    const updatedTickets = allTickets.map(t => 
      t.id === ticket.id ? { ...t, status: currentStatus, assigned: assignedTo } : t
    );
    localStorage.setItem('tickets', JSON.stringify(updatedTickets));
  }, [currentStatus, assignedTo, ticket.id]);

  const handlePostComment = () => {
    if (!comment.trim()) return;
    const newComment = {
      id: Date.now(),
      text: comment,
      author: userRole,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updatedComments = [...comments, newComment];
    setComments(updatedComments);
    localStorage.setItem(`comments_${ticket.id}`, JSON.stringify(updatedComments));
    setComment('');
  };

  const handleDelete = () => {
    const allTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    const filtered = allTickets.filter(t => t.id !== ticket.id);
    localStorage.setItem('tickets', JSON.stringify(filtered));
    onBack();
  };

  if (!ticket) return null;

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen font-sans antialiased text-black select-none">
      <AdminNavbar 
        currentView="tickets" 
        onNavigate={onNavigate} 
        onLogout={onLogout} 
        onSwitchRole={onSwitchRole} 
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-8">
          <div className="flex items-center space-x-3 w-96 border border-transparent hover:border-gray-300 transition-colors p-1">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" placeholder="Search tickets, users, or keywords..." className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:text-gray-400 cursor-text" />
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-1 text-gray-700 hover:text-black transition-colors cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#E04D4D]"></span>
            </button>
            <button onClick={onBack} className="bg-black hover:bg-neutral-900 text-white font-bold text-xs tracking-widest uppercase py-2 px-4 shadow-[2px_2px_0px_0px_rgba(224,77,77,1)] transition-transform active:scale-95 cursor-pointer">
              Back to List
            </button>
          </div>
        </header>

        <main className="p-8 space-y-6 flex-1 overflow-y-auto">
          <div className="space-y-2">
            <h1 className="text-5xl font-black font-condensed tracking-tighter">{ticket.id}</h1>
            <h2 className="text-2xl font-bold">{ticket.title}</h2>
          </div>

          <div className="flex space-x-3">
            <button className="px-8 py-3 border border-black bg-white hover:bg-gray-100 text-xs font-black uppercase tracking-widest cursor-pointer">Edit Ticket</button>
            <button onClick={handleDelete} className="px-8 py-3 border border-black bg-white hover:bg-[#E04D4D] hover:text-white transition-colors text-xs font-black uppercase tracking-widest cursor-pointer">Delete Ticket</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section className="border border-gray-300 bg-white p-8">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Ticket Information</h3>
                <div className="grid grid-cols-2 gap-8 text-sm">
                  <div><p className="text-gray-400 uppercase font-mono text-[10px]">Category</p><p className="font-bold text-base">{ticket.category}</p></div>
                  <div><p className="text-gray-400 uppercase font-mono text-[10px]">Priority</p><p className="font-bold text-base">{ticket.priority}</p></div>
                  <div><p className="text-gray-400 uppercase font-mono text-[10px]">Assigned To</p>
                    <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className="font-bold text-base bg-gray-50 border border-gray-200 p-2 w-full mt-1 cursor-pointer">
                      <option value="Unassigned">Unassigned</option>
                      <option value="J. Park">J. Park</option>
                      <option value="S. Chen">S. Chen</option>
                    </select>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <p className="text-gray-400 uppercase font-mono text-[10px] mb-3">Description</p>
                  <p className="text-base leading-relaxed whitespace-pre-wrap text-gray-800">{ticket.description}</p>
                </div>
              </section>

              <section className="border border-gray-300 bg-white p-8">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Update Status</h3>
                <select value={currentStatus} onChange={(e) => setCurrentStatus(e.target.value)} className="w-full border border-gray-300 p-4 text-base font-bold cursor-pointer">
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </section>
            </div>

            <div className="border border-black bg-white flex flex-col h-[600px]">
              <div className="p-4 border-b border-black">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-black text-xs uppercase tracking-widest">Conversation</span>
                  <select value={userRole} onChange={(e) => setUserRole(e.target.value)} className="text-[10px] font-bold border border-gray-300 p-1 cursor-pointer">
                    <option value="Admin">Role: Admin</option>
                    <option value="Technician">Role: Technician</option>
                    <option value="Staff">Role: Staff</option>
                  </select>
                </div>
                <p className="text-[10px] text-gray-500 italic">Use the dropdown to switch roles and simulate different user interactions within this conversation.</p>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {comments.map(c => (
                  <div key={c.id} className={`flex ${c.author === userRole ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 ${c.author === userRole ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>
                      <p className="font-bold text-xs">{c.author}</p>
                      <p className="text-sm mt-1">{c.text}</p>
                      <p className="text-[9px] mt-2 opacity-60">{c.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-black">
                <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder={`Add a comment as ${userRole}...`} className="w-full border border-gray-300 p-3 text-sm mb-3 focus:outline-none cursor-text" rows="3"></textarea>
                <button onClick={handlePostComment} className="w-full bg-black text-white text-xs font-black uppercase py-3 cursor-pointer">Post Comment</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}