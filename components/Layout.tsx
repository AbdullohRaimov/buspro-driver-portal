
import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { Menu, X, User as UserIcon } from 'lucide-react';
import BellButton from './BellButton';
import Profile from './Profile';
import { Driver } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  driver: Driver | null;
  setDriver: React.Dispatch<React.SetStateAction<Driver | null>>;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, driver, setDriver }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New schedule assigned', time: '2 min ago' },
    { id: 2, message: 'Payment processed', time: '1 hour ago' },
    { id: 3, message: 'System maintenance scheduled', time: '3 hours ago' },
  ]);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">
            B
          </div>
          <span className="text-xl font-bold tracking-tight">BusPro</span>
        </div>

        <nav className="mt-6 px-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${activeTab === item.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
              `}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 p-2">
            <img src="https://picsum.photos/seed/driver/50" className="w-10 h-10 rounded-full border-2 border-blue-500" />
            <div>
              <p className="text-sm font-semibold">Alex Johnson</p>
              <p className="text-xs text-slate-400">ID: DR-7782</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <button 
            className="p-2 lg:hidden text-slate-600"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <h1 className="text-lg font-bold text-slate-800 capitalize hidden sm:block">
            {NAV_ITEMS.find(n => n.id === activeTab)?.label}
          </h1>

          <div className="flex items-center gap-4">
            <BellButton count={notifications.length} onClick={() => setIsNotificationsOpen(true)} />
            <div className="h-8 w-px bg-slate-200"></div>
            <button
              className="flex items-center gap-2 p-1 hover:bg-slate-100 rounded-lg"
              onClick={() => setIsProfileOpen(true)}
            >
              <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600">
                <UserIcon size={18} />
              </div>
              <span className="text-sm font-medium hidden md:block">Profile</span>
            </button>
          </div>
        </header>

        {/* Profile Modal */}
        {isProfileOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsProfileOpen(false)} />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg overflow-auto">
                <div className="flex items-center justify-end p-3">
                  <button className="p-2 rounded-md text-slate-600" onClick={() => setIsProfileOpen(false)}>
                    <X />
                  </button>
                </div>
                <div className="p-6">
                  <Profile driver={driver} setDriver={setDriver} />
                </div>
              </div>
            </div>
          </>
        )}

        {/* Notifications Modal */}
        {isNotificationsOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsNotificationsOpen(false)} />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg overflow-auto">
                <div className="flex items-center justify-between p-4 border-b border-slate-200">
                  <h2 className="text-xl font-bold text-slate-800">Notifications</h2>
                  <button className="p-2 rounded-md text-slate-600" onClick={() => setIsNotificationsOpen(false)}>
                    <X />
                  </button>
                </div>
                <div className="p-6">
                  {notifications.length > 0 ? (
                    <div className="space-y-3">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <p className="font-medium text-slate-800">{notif.message}</p>
                          <p className="text-sm text-slate-500 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-slate-500">No notifications</p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
