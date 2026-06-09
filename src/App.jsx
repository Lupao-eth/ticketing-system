import React, { useState, useEffect } from 'react';
import Login from './login'; 
import AdminDashboard from './admin/admindashboard';
import TechnicianDashboard from './tech/techdashboard';
import CreateTicket from './admin/createticket';
import TicketsList from './admin/ticketlist';
import TicketOpen from './admin/ticketopen'; 
import Analytics from './admin/analytics';
import UserManagement from './admin/usermanagement';
import Settings from './admin/settings';

// Technician components
import TechTicketsList from './tech/techticket';
import TechTicketOpen from './tech/techticketopen';
import TechSettings from './tech/techsetting';

// Staff components
import StaffMyTickets from './staff/staffticket';
import StaffTicketOpen from './staff/staffticketopen';
import StaffSettings from './staff/staffsettings';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null); 
  
  const [currentView, setCurrentView] = useState('dashboard');
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    localStorage.setItem('tickets_data', JSON.stringify(tickets));
  }, [tickets]);

  const handleSaveTicket = (newTicket) => {
    setTickets((prevTickets) => [newTicket, ...prevTickets]);
  };

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
    setCurrentView('open-ticket');
  };

  const handleAuthentication = (role) => {
    setUserRole(role.toLowerCase());
    setIsAuthenticated(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setCurrentView('dashboard');
  };

  const handleSwitchRole = (role) => {
    setUserRole(role.toLowerCase());
    setCurrentView('dashboard');
  };

  const renderAuthenticatedView = () => {
    // 1. Technician View
    if (userRole === 'technician') {
      switch (currentView) {
        case 'dashboard':
          return <TechnicianDashboard tickets={tickets} onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
        case 'tickets':
          return <TechTicketsList tickets={tickets} onNavigate={(view) => setCurrentView(view)} onViewTicket={handleViewTicket} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
        case 'open-ticket':
          return <TechTicketOpen ticket={selectedTicket} onBack={() => setCurrentView('tickets')} onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
        case 'settings':
          return <TechSettings onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
        default:
          return <TechnicianDashboard tickets={tickets} onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
      }
    }

    // 2. Staff View
    if (userRole === 'staff') {
      switch (currentView) {
        case 'dashboard':
        case 'my-tickets':
          return <StaffMyTickets tickets={tickets} onNavigateToCreate={() => setCurrentView('create-ticket')} onNavigate={(view) => setCurrentView(view)} onViewTicket={handleViewTicket} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
        case 'open-ticket':
          return <StaffTicketOpen ticket={selectedTicket} onBack={() => setCurrentView('my-tickets')} onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
        case 'create-ticket':
          return (
            <CreateTicket 
              userRole={userRole}
              onCancel={() => setCurrentView('my-tickets')} 
              onSave={(newTicket) => {
                handleSaveTicket(newTicket);
                setCurrentView('my-tickets');
              }} 
              onNavigate={(view) => setCurrentView(view)} 
              onLogout={handleLogout}
              onSwitchRole={handleSwitchRole}
            />
          );
        case 'settings':
          return <StaffSettings onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
        default:
          return <StaffMyTickets tickets={tickets} onNavigateToCreate={() => setCurrentView('create-ticket')} onNavigate={(view) => setCurrentView(view)} onViewTicket={handleViewTicket} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
      }
    }

    // 3. Admin View
    switch (currentView) {
      case 'dashboard':
        return (
          <AdminDashboard 
            tickets={tickets} 
            setTickets={setTickets} 
            onNavigateToCreate={() => setCurrentView('create-ticket')} 
            onNavigate={(view) => setCurrentView(view)}
            onLogout={handleLogout}
            onSwitchRole={handleSwitchRole}
          />
        );
      case 'tickets':
        return (
          <TicketsList 
            tickets={tickets} 
            onNavigateToCreate={() => setCurrentView('create-ticket')} 
            onNavigate={(view) => setCurrentView(view)}
            onViewTicket={handleViewTicket}
            onLogout={handleLogout}
            onSwitchRole={handleSwitchRole}
          />
        );
      case 'open-ticket':
        return (
          <TicketOpen 
            ticket={selectedTicket} 
            onBack={() => setCurrentView('tickets')} 
            onNavigate={(view) => setCurrentView(view)}
            onLogout={handleLogout}
            onSwitchRole={handleSwitchRole}
          />
        );
      case 'create-ticket':
        return (
          <CreateTicket 
            userRole={userRole}
            onCancel={() => setCurrentView('dashboard')} 
            onSave={handleSaveTicket} 
            onNavigate={(view) => setCurrentView(view)}
            onLogout={handleLogout}
            onSwitchRole={handleSwitchRole}
          />
        );
      case 'analytics':
        return <Analytics onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
      case 'users':
        return <UserManagement onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
      case 'settings':
        return <Settings onNavigate={(view) => setCurrentView(view)} onLogout={handleLogout} onSwitchRole={handleSwitchRole} />;
      default:
        return (
          <AdminDashboard 
            tickets={tickets} 
            setTickets={setTickets} 
            onNavigateToCreate={() => setCurrentView('create-ticket')} 
            onNavigate={(view) => setCurrentView(view)}
            onLogout={handleLogout}
            onSwitchRole={handleSwitchRole}
          />
        );
    }
  };

  return (
    <>
      {isAuthenticated ? (
        renderAuthenticatedView()
      ) : (
        <Login onAuthenticate={handleAuthentication} />
      )}
    </>
  );
}

export default App;