import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';
import { ChakraProvider, useChakra } from './context/ChakraContext.tsx';
import Login from './pages/Login.tsx';
import Dashboard from './pages/Dashboard.tsx';
import NewSale from './pages/NewSale.tsx';
import History from './pages/History.tsx';
import OrderDetails from './pages/OrderDetails.tsx';
import Settings from './pages/Settings.tsx';
import Register from './pages/Register.tsx';
import Reports from './pages/Reports.tsx';
import React from 'react';
import Sidebar from './components/Sidebar.tsx';
import Header from './components/Header.tsx';
import { Menu, X } from 'lucide-react';
import { ToastProvider } from './context/ToastContext.tsx';


const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useChakra();
  if (!user) return <Navigate to="/login" />;
  return <>{children}</>;
};

const AppContent = () => {
  const { user } = useChakra();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className={user ? "dashboard-layout" : ""}>
        {user && (
          <div className="mobile-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800 }}>C</div>
              <span style={{ fontWeight: 700 }}>Chakra</span>
            </div>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer' }}
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        )}

        {user && (
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        <main className={user ? "main-content" : ""}>
          {user && <Header />}
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/new-sale" element={<ProtectedRoute><NewSale /></ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
            <Route path="/order/:id" element={<ProtectedRoute><OrderDetails /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

function App() {
  return (
    <ChakraProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ChakraProvider>
  );
}

export default App;
