import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface OfflineSubmission {
  clientId: string;
  type: 'quiz' | 'game' | 'exam' | 'assignment';
  payload: any;
  timestamp: string;
}

interface OfflineContextType {
  isOnline: boolean;
  offlineQueue: OfflineSubmission[];
  addToQueue: (submission: Omit<OfflineSubmission, 'clientId' | 'timestamp'>) => void;
  syncQueue: () => Promise<void>;
  clearQueue: () => void;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export function OfflineProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [offlineQueue, setOfflineQueue] = useState<OfflineSubmission[]>([]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load offline queue from localStorage
    const saved = localStorage.getItem('offlineQueue');
    if (saved) {
      try {
        setOfflineQueue(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load offline queue:', error);
      }
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    // Save queue to localStorage whenever it changes
    localStorage.setItem('offlineQueue', JSON.stringify(offlineQueue));
  }, [offlineQueue]);

  useEffect(() => {
    // Auto-sync when coming back online
    if (isOnline && offlineQueue.length > 0) {
      syncQueue();
    }
  }, [isOnline]);

  const addToQueue = (submission: Omit<OfflineSubmission, 'clientId' | 'timestamp'>) => {
    const newSubmission: OfflineSubmission = {
      ...submission,
      clientId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
    };

    setOfflineQueue(prev => [...prev, newSubmission]);
  };

  const syncQueue = async () => {
    if (!isOnline || offlineQueue.length === 0) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:5000/api/student/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ submissions: offlineQueue }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Sync successful:', data);
        setOfflineQueue([]);
      }
    } catch (error) {
      console.error('Sync failed:', error);
    }
  };

  const clearQueue = () => {
    setOfflineQueue([]);
  };

  return (
    <OfflineContext.Provider value={{
      isOnline,
      offlineQueue,
      addToQueue,
      syncQueue,
      clearQueue
    }}>
      {children}
    </OfflineContext.Provider>
  );
}

export function useOffline() {
  const context = useContext(OfflineContext);
  if (context === undefined) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
}