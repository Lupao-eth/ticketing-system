import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AdminNavbar from './adminnavbar';
import StaffNavbar from '../staff/staffsidebar';

export default function CreateTicket({ onCancel, onSave, onNavigate, onLogout, onSwitchRole, userRole }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [description, setDescription] = useState('');
  
  // States for notifications, modal, and validation highlighting
  const [notification, setNotification] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errors, setErrors] = useState({});

  const triggerNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation logic
    const newErrors = {};
    if (!title) newErrors.title = true;
    if (!category) newErrors.category = true;
    if (!priority) newErrors.priority = true;
    if (!description) newErrors.description = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      triggerNotification('error', 'PLEASE FILL OUT ALL REQUIRED FIELDS');
      return;
    }

    setErrors({}); // Clear errors on success

    const newTicket = {
      id: `#${1000 + Math.floor(Math.random() * 9000)}`,
      title,
      category,
      priority,
      description,
      pColor: priority === 'High' ? 'bg-[#E04D4D]' : priority === 'Medium' ? 'bg-neutral-800' : 'bg-gray-300',
      assigned: 'Unassigned',
      status: 'Open',
      sColor: 'bg-neutral-800',
      created: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };

    const existingTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    localStorage.setItem('tickets', JSON.stringify([...existingTickets, newTicket]));

    // Reset form fields
    setTitle('');
    setCategory('');
    setPriority('');
    setDescription('');

    setShowSuccessModal(true);
    if (onSave) onSave(newTicket);
  };

  return (
    <div className="flex bg-[#F4F4F4] min-h-screen font-sans antialiased text-black select-none">
      
      {/* 1. LEFT SIDEBAR - Dynamic based on role */}
      {userRole === 'staff' ? (
        <StaffNavbar 
          currentView="create-ticket" 
          onNavigate={onNavigate} 
          onLogout={onLogout} 
          onSwitchRole={onSwitchRole} 
        />
      ) : (
        <AdminNavbar 
          currentView="create-ticket" 
          onNavigate={onNavigate} 
          onLogout={onLogout} 
          onSwitchRole={onSwitchRole} 
        />
      )}

      {/* 2. RIGHT CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        
        {/* Error Notification Toast */}
        <AnimatePresence>
          {notification && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-4 right-8 z-[1000] p-4 border-2 border-black bg-black text-white w-72 shadow-lg"
            >
              <p className="font-black text-xs uppercase text-center tracking-widest">{notification.message}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Control Bar */}
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-8">
          <div className="flex items-center space-x-3 w-96">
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
          </div>
        </header>

        {/* Form Body Scroll Wrapper */}
        <main className="p-8 space-y-6 flex-1 overflow-y-auto flex flex-col justify-between">
          
          <div className="max-w-3xl space-y-6">
            <div className="text-left">
              <h1 className="text-5xl font-bold uppercase tracking-tight text-black m-0 leading-none font-condensed">
                NEW TICKET
              </h1>
              <p className="text-[11px] font-medium tracking-wide text-gray-400 mt-2 font-roboto">
                Submit a new support request. All fields marked with <span className="text-[#E04D4D]">*</span> are required.
              </p>
              <div className="w-12 h-1 bg-[#E04D4D] mt-3"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5 text-left">
                <label className={`text-[9px] font-black tracking-widest uppercase font-mono block ${errors.title ? 'text-[#E04D4D]' : 'text-gray-400'}`}>TICKET TITLE *</label>
                <input 
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Brief summary of the issue"
                  className={`w-full bg-white border p-3 text-sm font-medium tracking-wide text-black focus:outline-none font-roboto placeholder:text-gray-300 ${errors.title ? 'border-[#E04D4D]' : 'border-gray-800'}`}
                />
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 border bg-white ${errors.category || errors.priority ? 'border-[#E04D4D]' : 'border-gray-800'}`}>
                <div className="p-3 border-b md:border-b-0 md:border-r border-gray-800 text-left flex flex-col justify-between">
                  <label className={`text-[9px] font-black tracking-widest uppercase font-mono block mb-1 ${errors.category ? 'text-[#E04D4D]' : 'text-gray-400'}`}>CATEGORY *</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-black focus:outline-none font-roboto py-1 appearance-none cursor-pointer"
                  >
                    <option value="" disabled hidden>Select category...</option>
                    <option value="Network">Network</option>
                    <option value="Hardware">Hardware</option>
                    <option value="Account Access">Account Access</option>
                  </select>
                </div>

                <div className="p-3 text-left flex flex-col justify-between">
                  <label className={`text-[9px] font-black tracking-widest uppercase font-mono block mb-1 ${errors.priority ? 'text-[#E04D4D]' : 'text-gray-400'}`}>PRIORITY *</label>
                  <select 
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-black focus:outline-none font-roboto py-1 appearance-none cursor-pointer"
                  >
                    <option value="" disabled hidden>Select priority...</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className={`text-[9px] font-black tracking-widest uppercase font-mono block ${errors.description ? 'text-[#E04D4D]' : 'text-gray-400'}`}>DESCRIPTION *</label>
                <textarea 
                  rows="5"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide detailed information..."
                  className={`w-full bg-white border p-3 text-sm font-medium tracking-wide text-black focus:outline-none font-roboto placeholder:text-gray-300 resize-none ${errors.description ? 'border-[#E04D4D]' : 'border-gray-800'}`}
                ></textarea>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[9px] font-black tracking-widest text-gray-400 uppercase font-mono block">ATTACHMENTS</label>
                <div className="w-full border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center cursor-pointer hover:border-black transition-colors font-roboto">
                  <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                  <span className="text-xs font-bold text-gray-500 uppercase">Click to upload file</span>
                  <span className="text-[10px] font-medium text-gray-400 mt-1 uppercase">MAX 10 MB</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-0 pt-2 font-bold text-xs tracking-widest uppercase font-condensed">
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit" 
                  className="py-3.5 bg-[#111111] text-white hover:bg-black transition-colors flex items-center justify-center space-x-2 border border-black cursor-pointer"
                >
                  <span>SUBMIT TICKET</span>
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="button" 
                  onClick={onCancel} 
                  className="py-3.5 bg-white text-black hover:bg-gray-100 border border-l-0 border-black transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <span>CANCEL</span>
                </motion.button>
              </div>
            </form>
          </div>

          <footer className="pt-4 border-t border-gray-300 flex items-center justify-between text-[9px] font-bold tracking-widest text-gray-400 uppercase font-roboto">
            <div>TICKETING SYSTEM V2.41 — DEMO MODE</div>
            <div className="flex items-center space-x-2"><span className="w-2 h-2 bg-[#E04D4D] inline-block"></span><span>LIVE SIMULATION ACTIVE</span></div>
          </footer>
        </main>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[2000] p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className="bg-white p-8 w-full max-w-sm border-4 border-black text-center shadow-2xl"
            >
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                transition={{ delay: 0.2 }} 
                className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto mb-6 text-3xl font-black"
              >
                ✓
              </motion.div>
              <h2 className="text-2xl font-black uppercase mb-2">Ticket Submitted</h2>
              <p className="text-sm text-gray-600 mb-8 font-roboto">Your support request has been successfully recorded.</p>
              
              <div className="flex flex-col gap-3">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSuccessModal(false)} 
                  className="w-full bg-gray-200 text-black py-3 font-black uppercase tracking-widest hover:bg-gray-300 transition-colors cursor-pointer"
                >
                  CLOSE
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate(userRole === 'staff' ? 'my-tickets' : 'tickets')} 
                  className="w-full bg-[#E04D4D] text-white py-3 font-black uppercase tracking-widest hover:bg-red-700 transition-colors cursor-pointer"
                >
                  CHECK TICKETS
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}