import React, { createContext, useContext, useState, useEffect } from 'react';
import { PageRoute, ServiceItem, ProjectItem } from '../types';

interface Toast {
  id: string;
  title: string;
  message: string;
}

interface AppContextType {
  currentPage: PageRoute;
  navigateTo: (page: PageRoute) => void;
  selectedProjectForModal: ProjectItem | null;
  setSelectedProjectForModal: (project: ProjectItem | null) => void;
  selectedServiceForModal: ServiceItem | null;
  setSelectedServiceForModal: (service: ServiceItem | null) => void;
  isConsultationModalOpen: boolean;
  setIsConsultationModalOpen: (open: boolean) => void;
  consultationInitialService: string | undefined;
  openConsultationModal: (serviceName?: string) => void;
  toasts: Toast[];
  showToast: (title: string, message: string) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Sync page state with hash router for multi-page behavior
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (['home', 'about', 'services', 'portfolio', 'contact'].includes(hash)) {
      return hash as PageRoute;
    }
    return 'home';
  });

  const [selectedProjectForModal, setSelectedProjectForModal] = useState<ProjectItem | null>(null);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<ServiceItem | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState<boolean>(false);
  const [consultationInitialService, setConsultationInitialService] = useState<string | undefined>(undefined);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Navigation handler
  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Listen to browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'about', 'services', 'portfolio', 'contact'].includes(hash)) {
        setCurrentPage(hash as PageRoute);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openConsultationModal = (serviceName?: string) => {
    setConsultationInitialService(serviceName);
    setIsConsultationModalOpen(true);
  };

  const showToast = (title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigateTo,
        selectedProjectForModal,
        setSelectedProjectForModal,
        selectedServiceForModal,
        setSelectedServiceForModal,
        isConsultationModalOpen,
        setIsConsultationModalOpen,
        consultationInitialService,
        openConsultationModal,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
