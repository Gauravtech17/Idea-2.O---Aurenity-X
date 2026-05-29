import React, { useEffect, useState } from 'react';
import { ShieldCheck, AlertTriangle, Bell, Check } from 'lucide-react';
import { bankApi } from '../../api/bankApi';
import { BankingNotification } from '../../types';

export const DashboardNotificationList: React.FC = () => {
  const [notifications, setNotifications] = useState<BankingNotification[]>([]);

  const fetchNotifs = async () => {
    try {
      const data = await bankApi.getNotifications();
      // Show first 3 notifications
      setNotifications(data.slice(0, 3));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 4000);
    return () => clearInterval(interval);
  }, []);

  const markRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setNotifications(updated);
    // Update local storage too if matching
    const allNotifsStr = localStorage.getItem('union_bank_notifications');
    if (allNotifsStr) {
      const allNotifs: BankingNotification[] = JSON.parse(allNotifsStr);
      const updatedAll = allNotifs.map(n => n.id === id ? { ...n, read: true } : n);
      localStorage.setItem('union_bank_notifications', JSON.stringify(updatedAll));
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-5 border-b border-gray-150 bg-gray-50 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-800 text-sm md:text-base">Security & Service Alerts</h3>
          <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-0.5">Critical updates</p>
        </div>
      </div>

      <div className="p-5 space-y-4 overflow-y-auto flex-1 max-h-[300px]">
        {notifications.length === 0 ? (
          <div className="text-center text-xs text-gray-400 py-6">No new security notifications.</div>
        ) : (
          notifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`p-3 rounded-xl border flex items-start space-x-3 transition-colors ${
                notif.read ? 'bg-white border-gray-150' : 'bg-unionBlue/5 border-unionBlue/20 shadow-sm'
              }`}
            >
              <div className="mt-0.5 flex-shrink-0">
                {notif.type === 'security' && <ShieldCheck className="w-5 h-5 text-unionRed" />}
                {notif.type === 'warning' && <AlertTriangle className="w-5 h-5 text-warning" />}
                {notif.type === 'info' && <Bell className="w-5 h-5 text-unionBlue" />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-gray-800">{notif.title}</span>
                  {!notif.read && (
                    <button 
                      onClick={() => markRead(notif.id)}
                      className="text-[10px] text-unionBlue hover:text-unionBlue-dark hover:underline flex items-center font-bold"
                    >
                      <Check className="w-3 h-3 mr-0.5" />
                      <span>Dismiss</span>
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">{notif.content}</p>
                <span className="text-[9px] text-gray-400 font-semibold mt-1 block">{notif.date}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default DashboardNotificationList;
