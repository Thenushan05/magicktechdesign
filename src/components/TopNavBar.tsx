import React from 'react';
import { Project } from '../types';

interface TopNavBarProps {
  projects: Project[];
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  onNotificationClick?: () => void;
  onGenerateClick?: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  projects,
  activeProjectId,
  setActiveProjectId,
  onNotificationClick,
  onGenerateClick,
}) => {
  const activeProject = projects.find((p) => p.id === activeProjectId);

  return (
    <header
      className="bg-white border-b border-[#897267]/15 px-6 py-4 flex items-center justify-between sticky top-0 z-30 select-none shadow-sm shadow-[#20224f]/[0.02]"
      id="top-nav-bar"
    >
      {/* Active Project Dropdown Context */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-sans-inter text-[#897267] uppercase tracking-wider font-semibold">
          <span className="material-symbols-outlined text-base">architecture</span>
          Active Workspace Context:
        </div>
        
        <div className="relative">
          <select
            value={activeProjectId}
            onChange={(e) => setActiveProjectId(e.target.value)}
            className="appearance-none bg-[#f5f4ec] border border-[#dcc1b4] text-[#141643] text-sm font-semibold rounded-xl pl-4 pr-10 py-2.5 outline-none hover:bg-[#eae8e0] focus:ring-2 focus:ring-[#DB7233]/20 transition-all cursor-pointer font-display-manrope shadow-sm"
            id="global-project-selector"
          >
            {projects.map((proj) => (
              <option key={proj.id} value={proj.id}>
                {proj.name} ({proj.id})
              </option>
            ))}
          </select>
          <span className="material-symbols-outlined text-[#141643] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-lg">
            unfold_more
          </span>
        </div>

        {activeProject && (
          <div className="hidden lg:flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-[#f0eee6] text-[#564339] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DB7233]"></span>
            {activeProject.dimensions.layoutType} Layout • {activeProject.dimensions.length}"x{activeProject.dimensions.width}"x{activeProject.dimensions.height}"
          </div>
        )}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        {/* Quick Automation Launch */}
        <button
          onClick={onGenerateClick}
          className="btn-primary text-xs px-4 py-2.5 flex items-center gap-2 font-semibold shadow-sm font-sans-inter cursor-pointer"
          id="navbar-quick-run-btn"
        >
          <span className="material-symbols-outlined text-base">auto_awesome</span>
          Run Automation Engine
        </button>

        {/* Notifications Mock */}
        <button
          onClick={onNotificationClick}
          className="p-2.5 rounded-xl text-[#564339] hover:bg-[#f0eee6] transition-colors relative cursor-pointer border border-[#897267]/15"
          title="Validation Alerts"
          id="navbar-notifications-btn"
        >
          <span className="material-symbols-outlined text-xl">notifications_active</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ba1a1a]"></span>
        </button>

        {/* Vertical divider */}
        <div className="h-6 w-[1px] bg-[#897267]/25"></div>

        {/* Premium User profile card */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#141643] to-[#585a8a] flex items-center justify-center border-2 border-white shadow-md">
            <span className="font-display-manrope font-bold text-sm text-white">MT</span>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-semibold font-display-manrope text-[#141643] leading-none">
              Marc Thompson, AIA
            </span>
            <span className="text-[10px] text-[#897267] font-medium font-sans-inter mt-1">
              Principal Architectural Designer
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
