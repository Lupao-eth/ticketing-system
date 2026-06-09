import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AdminNavbar from './adminnavbar';

export default function UserManagement({ onNavigate, onLogout, onSwitchRole }) {
  const [users, setUsers] = useState([
    { id: 'U001', name: 'Alexandra Reed', email: 'alex@ticketing.io', role: 'Admin', status: 'Active', login: '2024-01-15 08:30' },
    { id: 'U002', name: 'James Park', email: 'j.park@ticketing.io', role: 'Technician', status: 'Active', login: '2024-01-15 09:15' },
    { id: 'U003', name: 'Sarah Thompson', email: 's.thompson@ticketing.io', role: 'Staff', status: 'Active', login: '2024-01-14 16:45' },
    { id: 'U005', name: 'David Okafor', email: 'd.okafor@ticketing.io', role: 'Staff', status: 'Inactive', login: '2024-01-10 14:20' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [currentUser, setCurrentUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleSaveUser = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    if (modalMode === 'add') {
      const newUser = { ...data, id: `U00${users.length + 1}`, status: 'Active', login: new Date().toLocaleString() };
      setUsers([...users, newUser]);
    } else {
      setUsers(users.map(u => u.id === currentUser.id ? { ...u, ...data } : u));
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    setUsers(users.filter(u => u.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="flex flex-col md:flex-row bg-[#F4F4F4] min-h-screen font-sans">
      <AdminNavbar 
        currentView="users" 
        onNavigate={onNavigate} 
        onLogout={onLogout} 
        onSwitchRole={onSwitchRole} 
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-14 bg-[#F4F4F4] border-b border-gray-300 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center space-x-3 w-full md:w-96 border border-transparent hover:border-gray-300 transition-colors p-1">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" placeholder="Search..." className="w-full bg-transparent text-sm font-medium tracking-wide text-gray-700 focus:outline-none font-roboto placeholder:text-sm placeholder:text-gray-400" />
          </div>

          <div className="flex items-center space-x-4 md:space-x-6">
            <button className="relative p-1 text-gray-700 hover:text-black transition-colors focus:outline-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#E04D4D]"></span>
            </button>
            <button 
              onClick={() => onNavigate('create-ticket')}
              className="bg-black hover:bg-neutral-900 text-white font-bold text-[10px] md:text-xs tracking-widest uppercase py-2 px-3 md:px-4 shadow-[2px_2px_0px_0px_rgba(224,77,77,1)] font-condensed transition-transform active:scale-95"
            >
              + New Ticket
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 md:p-8 overflow-y-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">Users</h1>
              <p className="text-[10px] md:text-xs text-gray-500 mt-1 max-w-md">
                {users.length} registered users. The users displayed on this page are sample staff accounts created for demonstration purposes only.
              </p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }}
              onClick={() => { setModalMode('add'); setCurrentUser(null); setIsModalOpen(true); }}
              className="bg-black text-white px-6 py-2 text-sm font-bold uppercase hover:bg-[#E04D4D] transition-colors w-full md:w-auto"
            >+ Add User</motion.button>
          </div>

          {/* Responsive Table Container */}
          <div className="bg-white border border-gray-300 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300 text-[10px] uppercase font-black text-gray-400">
                  <th className="p-4">ID</th><th className="p-4">Name</th><th className="p-4">Email</th>
                  <th className="p-4">Role</th><th className="p-4">Status</th><th className="p-4">Last Login</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="font-roboto">
                <AnimatePresence>
                  {users.map((user) => (
                    <motion.tr key={user.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-gray-200 text-xs font-medium hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-gray-500">{user.id}</td>
                      <td className="p-4 font-bold text-black">{user.name}</td>
                      <td className="p-4 text-gray-500">{user.email}</td>
                      <td className="p-4 flex items-center gap-2"><span className={`w-2 h-2 ${user.role === 'Admin' ? 'bg-[#E04D4D]' : 'bg-black'}`}></span>{user.role}</td>
                      <td className={`p-4 ${user.status === 'Active' ? 'text-black' : 'text-gray-400'}`}>● {user.status}</td>
                      <td className="p-4 text-gray-400">{user.login}</td>
                      <td className="p-4 flex justify-center gap-2">
                        <motion.button whileHover={{ scale: 1.1, backgroundColor: "#000", color: "#fff" }} whileTap={{ scale: 0.9 }} onClick={() => { setModalMode('edit'); setCurrentUser(user); setIsModalOpen(true); }} className="p-2 border border-black transition-all">✎</motion.button>
                        <motion.button whileHover={{ scale: 1.1, backgroundColor: "#ef4444", color: "#fff" }} whileTap={{ scale: 0.9 }} onClick={() => setDeleteId(user.id)} className="p-2 border border-red-500 text-red-500 transition-all">🗑</motion.button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.form initial={{ y: 20 }} animate={{ y: 0 }} onSubmit={handleSaveUser} className="bg-white p-6 md:p-8 w-full max-w-sm space-y-4 border border-black shadow-2xl">
              <h2 className="text-xl font-bold uppercase">{modalMode} User</h2>
              <input name="name" defaultValue={currentUser?.name} placeholder="Name" className="w-full border p-2 focus:outline-none focus:border-black" required />
              <input name="email" defaultValue={currentUser?.email} placeholder="Email" className="w-full border p-2 focus:outline-none focus:border-black" required />
              <select name="role" defaultValue={currentUser?.role} className="w-full border p-2 focus:outline-none focus:border-black"><option>Admin</option><option>Technician</option><option>Staff</option></select>
              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-black text-white py-2 uppercase font-bold hover:bg-[#E04D4D] transition-colors">Save</button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 border border-black py-2 uppercase font-bold hover:bg-gray-100 transition-colors">Cancel</button>
              </div>
            </motion.form>
          </motion.div>
        )}
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-8 w-80 text-center border border-black shadow-2xl">
              <h2 className="font-bold mb-4 uppercase">Confirm Delete?</h2>
              <div className="flex gap-2">
                <button onClick={handleDelete} className="flex-1 bg-red-600 text-white py-2 uppercase font-bold hover:bg-red-700">Delete</button>
                <button onClick={() => setDeleteId(null)} className="flex-1 border border-black py-2 uppercase font-bold hover:bg-gray-100">Cancel</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}