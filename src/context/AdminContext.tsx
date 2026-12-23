import { createContext, useContext, useState, useEffect, useCallback, useMemo, ReactNode } from 'react';
import { DashboardAppointment, DashboardOrder, DashboardMessage } from '../types';
import { MOCK_APPOINTMENTS, MOCK_ORDERS, MOCK_MESSAGES } from '../mockData';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

interface AdminContextType {
  isLoggedIn: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  appointments: DashboardAppointment[];
  addAppointment: (app: Omit<DashboardAppointment, 'id' | 'createdAt'>) => void;
  updateAppointmentStatus: (id: string, status: string) => void;
  updateAppointment: (id: string, updatedFields: Partial<DashboardAppointment>) => void;
  deleteAppointment: (id: string) => void;
  orders: DashboardOrder[];
  addOrder: (order: Omit<DashboardOrder, 'id' | 'createdAt'>) => void;
  updateOrderStatus: (id: string, status: string) => void;
  updateOrder: (id: string, updatedFields: Partial<DashboardOrder>) => void;
  deleteOrder: (id: string) => void;
  messages: DashboardMessage[];
  addMessage: (message: Omit<DashboardMessage, 'id' | 'date' | 'isRead'>) => void;
  markMessageAsRead: (id: string) => void;
  deleteMessage: (id: string) => void;
  viewState: 'public' | 'admin';
  setViewState: (state: 'public' | 'admin') => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sartorial_is_logged_in') === 'true';
    } catch {
      return false;
    }
  });

  const [appointments, setAppointments] = useState<DashboardAppointment[]>(() =>
    readStorage('sartorial_appointments', MOCK_APPOINTMENTS)
  );

  const [orders, setOrders] = useState<DashboardOrder[]>(() =>
    readStorage('sartorial_orders', MOCK_ORDERS)
  );

  const [messages, setMessages] = useState<DashboardMessage[]>(() =>
    readStorage('sartorial_messages', MOCK_MESSAGES)
  );

  // Watch URL hash for #admin or path `/admin` to toggle viewState automatically
  const [viewState, setViewStateState] = useState<'public' | 'admin'>(() => {
    if (typeof window === 'undefined') return 'public';
    return window.location.hash === '#admin' || window.location.pathname.endsWith('/admin')
      ? 'admin'
      : 'public';
  });

  const setViewState = useCallback((state: 'public' | 'admin') => {
    setViewStateState(state);
    if (typeof window !== 'undefined') {
      if (state === 'admin') {
        window.location.hash = '#admin';
      } else if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#admin') {
        setViewStateState('admin');
      } else if (!hash || hash === '#') {
        setViewStateState('public');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync to localStorage on changes
  useEffect(() => {
    writeStorage('sartorial_is_logged_in', isLoggedIn.toString());
  }, [isLoggedIn]);

  useEffect(() => {
    writeStorage('sartorial_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    writeStorage('sartorial_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    writeStorage('sartorial_messages', JSON.stringify(messages));
  }, [messages]);

  // Auth flow with demo credentials for preview panel
  const login = useCallback((username: string, password: string): boolean => {
    if (username.trim().toLowerCase() === 'admin' && password === 'admin123') {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  // Orders actions
  const addOrder = useCallback((order: Omit<DashboardOrder, 'id' | 'createdAt'>) => {
    const newId = `ORD-${Math.floor(2000 + Math.random() * 1000)}`;
    const today = new Date().toISOString().split('T')[0];
    const newOrder: DashboardOrder = {
      ...order,
      id: newId,
      createdAt: today,
    };
    setOrders(prev => [newOrder, ...prev]);
  }, []);

  const updateOrderStatus = useCallback((id: string, status: string) => {
    setOrders(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item))
    );
  }, []);

  const updateOrder = useCallback((id: string, updatedFields: Partial<DashboardOrder>) => {
    setOrders(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  }, []);

  const deleteOrder = useCallback((id: string) => {
    setOrders(prev => prev.filter(item => item.id !== id));
  }, []);

  // Appointments actions
  const addAppointment = useCallback((app: Omit<DashboardAppointment, 'id' | 'createdAt'>) => {
    const newId = `APP-${Math.floor(100 + Math.random() * 900)}`;
    const today = new Date().toISOString().split('T')[0];
    const newAppointment: DashboardAppointment = {
      ...app,
      id: newId,
      createdAt: today,
    };
    setAppointments(prev => [newAppointment, ...prev]);

    const estPriceMap: Record<string, number> = {
      bespoke: 5500,
      upcycling: 1500,
      business: 4200,
      konsultacja: 0,
    };
    const price = estPriceMap[app.serviceType] || 2500;

    if (app.serviceType !== 'konsultacja') {
      addOrder({
        clientName: app.name,
        email: app.email,
        phone: app.phone,
        garmentType: app.serviceType === 'bespoke' ? 'Garnitur Tweed Bespoke' : (app.serviceType === 'upcycling' ? 'Poprawka Marynarki' : 'Garderoba Kapsułowa'),
        fabric: app.notes.includes('tkanin') ? 'Próbniki wełny Loro Piana' : 'Zaproponowane próbki rzemieślnicze',
        price,
        status: 'Pomiar',
        estimatedCompletion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }
  }, [addOrder]);

  const updateAppointmentStatus = useCallback((id: string, status: string) => {
    setAppointments(prev =>
      prev.map(item => (item.id === id ? { ...item, status } : item))
    );
  }, []);

  const updateAppointment = useCallback((id: string, updatedFields: Partial<DashboardAppointment>) => {
    setAppointments(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  }, []);

  const deleteAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.filter(item => item.id !== id));
  }, []);

  // Message actions
  const addMessage = useCallback((message: Omit<DashboardMessage, 'id' | 'date' | 'isRead'>) => {
    const newId = `MSG-${Math.floor(100 + Math.random() * 900)}`;
    const today = new Date().toISOString().split('T')[0];
    const newMessage: DashboardMessage = {
      ...message,
      id: newId,
      date: today,
      isRead: false,
    };
    setMessages(prev => [newMessage, ...prev]);
  }, []);

  const markMessageAsRead = useCallback((id: string) => {
    setMessages(prev =>
      prev.map(item => (item.id === id ? { ...item, isRead: true } : item))
    );
  }, []);

  const deleteMessage = useCallback((id: string) => {
    setMessages(prev => prev.filter(item => item.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      isLoggedIn,
      login,
      logout,
      appointments,
      addAppointment,
      updateAppointmentStatus,
      updateAppointment,
      deleteAppointment,
      orders,
      addOrder,
      updateOrderStatus,
      updateOrder,
      deleteOrder,
      messages,
      addMessage,
      markMessageAsRead,
      deleteMessage,
      viewState,
      setViewState,
    }),
    [
      isLoggedIn,
      login,
      logout,
      appointments,
      addAppointment,
      updateAppointmentStatus,
      updateAppointment,
      deleteAppointment,
      orders,
      addOrder,
      updateOrderStatus,
      updateOrder,
      deleteOrder,
      messages,
      addMessage,
      markMessageAsRead,
      deleteMessage,
      viewState,
      setViewState,
    ]
  );

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
