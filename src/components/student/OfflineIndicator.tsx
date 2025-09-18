import React from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { useOffline } from '../../contexts/OfflineContext';

export function OfflineIndicator() {
  const { isOnline, offlineQueue, syncQueue } = useOffline();

  return (
    <div className="flex items-center space-x-2">
      {/* Online/Offline Status */}
      <div className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
        isOnline 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {isOnline ? (
          <Wifi className="w-4 h-4 mr-2" />
        ) : (
          <WifiOff className="w-4 h-4 mr-2" />
        )}
        {isOnline ? 'Online' : 'Offline'}
      </div>

      {/* Offline Queue Indicator */}
      {offlineQueue.length > 0 && (
        <div className="flex items-center space-x-2">
          <div className="bg-yellow-100 text-yellow-800 px-3 py-2 rounded-lg text-sm font-medium">
            {offlineQueue.length} pending
          </div>
          {isOnline && (
            <button
              onClick={syncQueue}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Sync offline data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}