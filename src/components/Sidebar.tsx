import React from 'react';
import { ActiveScreen } from '../types';

interface SidebarProps {
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeScreen,
  setActiveScreen,
  collapsed,
  setCollapsed,
}) => {
  const menuItems = [
    { id: 'dashboard' as ActiveScreen, label: 'Dashboard', icon: 'dashboard' },
    { id: 'projects' as ActiveScreen, label: 'Projects', icon: 'folder_open' },
    { id: 'upload' as ActiveScreen, label: 'Upload Data', icon: 'upload_file' },
    { id: 'master-sheets' as ActiveScreen, label: 'Master Sheets', icon: 'table_view' },
    { id: 'generate-report' as ActiveScreen, label: 'Generate Report', icon: 'auto_awesome' },
    { id: 'generated-reports' as ActiveScreen, label: 'Generated Reports', icon: 'history' },
    { id: 'settings' as ActiveScreen, label: 'Settings', icon: 'settings' },
  ];

  return (
    <aside
      className={`bg-[#141643] text-[#f3f1e9] flex flex-col justify-between transition-all duration-300 ease-in-out select-none border-r border-[#897267]/20 ${
        collapsed ? 'w-20' : 'w-72'
      } h-screen sticky top-0`}
      id="app-sidebar"
    >
      {/* Brand & Logo Header */}
      <div>
        <div className="p-6 border-b border-[#f3f1e9]/10 flex items-center justify-between">
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#DB7233] flex items-center justify-center shadow-lg shadow-[#DB7233]/20">
                <span className="material-symbols-outlined text-white text-2xl font-bold">countertops</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display-manrope font-extrabold text-base tracking-wider text-white uppercase leading-none">
                  MagickTech
                </span>
                <span className="text-[10px] text-[#ffb690] font-sans-inter uppercase tracking-[0.15em] mt-1 font-semibold">
                  Design Automation
                </span>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-[#DB7233] flex items-center justify-center mx-auto shadow-lg shadow-[#DB7233]/20">
              <span className="material-symbols-outlined text-white text-xl">countertops</span>
            </div>
          )}

          {/* Toggle Button for sidebar */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex p-1.5 rounded-lg hover:bg-[#f3f1e9]/10 text-[#f3f1e9]/70 hover:text-white transition-colors cursor-pointer"
            title={collapsed ? 'Expand menu' : 'Collapse menu'}
            id="sidebar-toggle-btn"
          >
            <span className="material-symbols-outlined text-lg">
              {collapsed ? 'first_page' : 'last_page'}
            </span>
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1.5 mt-4">
          {menuItems.map((item) => {
            const isActive = activeScreen === item.id || (item.id === 'generated-reports' && activeScreen === 'report-preview');
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-200 cursor-pointer group relative ${
                  isActive
                    ? 'bg-[#DB7233] text-white shadow-md shadow-[#DB7233]/15 font-semibold'
                    : 'text-[#f3f1e9]/75 hover:bg-[#f3f1e9]/5 hover:text-white'
                }`}
                id={`sidebar-link-${item.id}`}
              >
                <span className={`material-symbols-outlined transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? 'text-white' : 'text-[#dcc1b4] group-hover:text-white'
                }`}>
                  {item.icon}
                </span>

                {!collapsed && (
                  <span className="font-sans-inter text-sm tracking-wide">
                    {item.label}
                  </span>
                )}

                {/* Micro tooltip for collapsed sidebar */}
                {collapsed && (
                  <div className="absolute left-24 bg-[#141643] border border-[#f3f1e9]/10 text-white text-xs py-2 px-3 rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-xl z-50">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* System Status / User Footer */}
      <div className="p-4 border-t border-[#f3f1e9]/10">
        {!collapsed ? (
          <div className="bg-[#f3f1e9]/5 p-3.5 rounded-xl border border-[#f3f1e9]/10 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] animate-pulse"></span>
              <span className="text-xs font-sans-inter text-[#f3f1e9]/80 font-medium">Design Engine Online</span>
            </div>
            <div className="text-[11px] font-mono text-[#dcc1b4]/70">
              v2.4-stable
            </div>
          </div>
        ) : (
          <div className="flex justify-center" title="Design Engine Online">
            <span className="w-3 h-3 rounded-full bg-[#16a34a] animate-pulse"></span>
          </div>
        )}
      </div>
    </aside>
  );
};
