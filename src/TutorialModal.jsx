import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TutorialModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }} 
            animate={{ scale: 1, y: 0 }} 
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white p-8 max-w-sm w-full border-4 border-black text-center shadow-2xl relative"
          >
            {/* Close/Skip Button */}
            <button 
              onClick={onClose}
              className="absolute top-2 right-3 text-gray-400 hover:text-black font-black uppercase text-xs tracking-widest"
            >
              Skip
            </button>

            <div className="w-16 h-16 bg-[#E04D4D] text-white flex items-center justify-center mx-auto mb-6 text-2xl font-black">
              !
            </div>
            
            <h2 className="text-2xl font-black uppercase mb-4">Message</h2>
            <p className="text-sm text-gray-600 font-roboto mb-8 leading-relaxed">
              This system is intended for demonstration purposes only and may not represent a fully polished 
              production environment. It is designed to showcase the overall workflow and key functionalities. 
              Users may create tickets and explore the features available to each role within the system.
            </p>
            
            <button 
              onClick={onClose}
              className="w-full bg-black text-white py-3 font-black uppercase tracking-widest hover:bg-neutral-800 transition-colors"
            >
              I understand
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}