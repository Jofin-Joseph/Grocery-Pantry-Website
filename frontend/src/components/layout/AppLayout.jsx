import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { ItemModal } from '../inventory/ItemModal';
import { ToastContainer } from '../common/ToastContainer';
import { usePantry } from '../../context/PantryContext';

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [addItemModalOpen, setAddItemModalOpen] = useState(false);
  const { addItem } = usePantry();

  return (
    <div className="app-container">
      {/* Desktop & Mobile Sidebar */}
      <div className={`sidebar-wrapper ${mobileOpen ? 'open' : ''}`}>
        <Sidebar 
          onOpenAddItem={() => setAddItemModalOpen(true)} 
          onCloseMobile={() => setMobileOpen(false)} 
        />
      </div>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 45,
          }}
        />
      )}

      {/* Main Content Area */}
      <div className="main-content">
        <Navbar 
          onToggleMobile={() => setMobileOpen(!mobileOpen)} 
          onOpenAddItem={() => setAddItemModalOpen(true)}
        />
        <main className="page-wrapper">
          <Outlet />
        </main>
      </div>

      {/* Global Add Item Modal */}
      {addItemModalOpen && (
        <ItemModal
          isOpen={addItemModalOpen}
          onClose={() => setAddItemModalOpen(false)}
          onSubmit={async (data) => {
            await addItem(data);
            setAddItemModalOpen(false);
          }}
        />
      )}

      {/* Toast Notification Mount */}
      <ToastContainer />
    </div>
  );
};
