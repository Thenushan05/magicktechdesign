import React from 'react';
import { Project, GeneratedReport, MasterSheet, ActiveScreen } from '../types';

interface DashboardViewProps {
  projects: Project[];
  reports: GeneratedReport[];
  sheets: MasterSheet[];
  activeProjectId: string;
  setActiveScreen: (screen: ActiveScreen) => void;
  setActiveProjectId: (id: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  reports,
  sheets,
  activeProjectId,
  setActiveScreen,
  setActiveProjectId,
}) => {
  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  // Calculations
  const totalProjects = projects.length;
  const processingCount = reports.filter((r) => r.status === 'Processing').length;
  const activeAlertsCount = reports.reduce((acc: number, r) => acc + r.alerts.length, 0);
  const totalInventoryParts = sheets.reduce((acc: number, s) => acc + s.rows.length, 0);

  // Layout distributions for a neat mini SVG graph
  const layoutCounts = projects.reduce((acc: Record<string, number>, p) => {
    const layout = p.dimensions.layoutType;
    acc[layout] = (acc[layout] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalLayouts = Object.keys(layoutCounts).reduce((acc: number, key) => acc + (layoutCounts[key] || 0), 0);

  // Status breakdown for projects
  const statusCounts = projects.reduce((acc: Record<string, number>, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard-view">
      {/* Welcome Banner */}
      <div className="bg-[#141643] p-8 rounded-2xl relative overflow-hidden text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#897267]/20">
        <div className="absolute right-0 top-0 w-96 h-96 bg-gradient-to-br from-[#DB7233] to-transparent opacity-10 blur-3xl pointer-events-none"></div>
        <div className="space-y-2 z-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#ffb690] font-bold font-sans-inter">
            MagickTech Design Automation Platform
          </span>
          <h1 className="text-3xl font-extrabold font-display-manrope tracking-tight text-white">
            Architectural Workspace Overview
          </h1>
          <p className="text-sm text-[#f3f1e9]/80 font-sans-inter max-w-xl leading-relaxed">
            Automate kitchen dimensional checks, compliance, structural clearances, and export rich Bill of Materials (BOM) & client reports in seconds.
          </p>
        </div>
        
        <div className="flex gap-3 z-10 shrink-0">
          <button
            onClick={() => setActiveScreen('generate-report')}
            className="btn-primary px-5 py-3 text-sm font-semibold flex items-center gap-2 cursor-pointer"
            id="dashboard-new-report-btn"
          >
            <span className="material-symbols-outlined text-lg">auto_awesome</span>
            Create Report
          </button>
          <button
            onClick={() => setActiveScreen('projects')}
            className="bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-xl px-5 py-3 text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer"
            id="dashboard-all-projects-btn"
          >
            <span className="material-symbols-outlined text-lg">folder_open</span>
            Browse Projects
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="dashboard-stats-grid">
        {/* KPI 1 */}
        <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-[#585a8a]/10 text-[#585a8a] flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl font-semibold">folder_shared</span>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-display-manrope text-[#141643]">{totalProjects}</div>
            <div className="text-xs font-semibold text-[#897267] uppercase tracking-wider mt-1">Total Projects</div>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-[#007f9f]/10 text-[#007f9f] flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl font-semibold">hourglass_empty</span>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-display-manrope text-[#141643]">{processingCount}</div>
            <div className="text-xs font-semibold text-[#897267] uppercase tracking-wider mt-1">Active Queue</div>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-[#ba1a1a]/10 text-[#ba1a1a] flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl font-semibold">warning</span>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-display-manrope text-[#141643]">{activeAlertsCount}</div>
            <div className="text-xs font-semibold text-[#897267] uppercase tracking-wider mt-1">Validation Alerts</div>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-[#DB7233]/10 text-[#DB7233] flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl font-semibold">database</span>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-display-manrope text-[#141643]">{totalInventoryParts}</div>
            <div className="text-xs font-semibold text-[#897267] uppercase tracking-wider mt-1">Cataloged Parts</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Active Context vs Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 Columns: Selected Context & Project Preview */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden" id="dashboard-active-context-card">
            <div className="px-6 py-5 border-b border-[#897267]/10 flex items-center justify-between bg-[#fbf9f1]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#DB7233]">room_preferences</span>
                <h3 className="font-display-manrope font-extrabold text-base text-[#141643]">
                  Selected Project Specification Context
                </h3>
              </div>
              <button
                onClick={() => setActiveScreen('projects')}
                className="text-xs font-bold text-[#DB7233] hover:underline cursor-pointer flex items-center gap-1"
              >
                Manage Projects
                <span className="material-symbols-outlined text-sm font-semibold">chevron_right</span>
              </button>
            </div>

            {activeProject ? (
              <div className="p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-bold font-display-manrope text-[#141643]">
                      {activeProject.name}
                    </h4>
                    <p className="text-xs text-[#897267] mt-1">
                      Client: <span className="font-semibold text-[#564339]">{activeProject.clientName}</span>
                    </p>
                  </div>
                  <span className={`status-badge status-${activeProject.status.toLowerCase()}`}>
                    {activeProject.status}
                  </span>
                </div>

                <p className="text-sm text-[#564339] bg-[#f5f4ec] p-4 rounded-xl border border-[#897267]/10 font-sans-inter italic leading-relaxed">
                  "{activeProject.description}"
                </p>

                {/* Spec details grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-sans-inter">
                  <div className="bg-[#fbf9f1] p-3 rounded-xl border border-[#897267]/5">
                    <div className="text-[#897267] font-semibold uppercase tracking-wider mb-1">Layout Configuration</div>
                    <div className="text-sm font-bold text-[#141643]">{activeProject.dimensions.layoutType} Shape</div>
                  </div>
                  <div className="bg-[#fbf9f1] p-3 rounded-xl border border-[#897267]/5">
                    <div className="text-[#897267] font-semibold uppercase tracking-wider mb-1">Room Envelope</div>
                    <div className="text-sm font-bold text-[#141643]">
                      {activeProject.dimensions.length}" L × {activeProject.dimensions.width}" W × {activeProject.dimensions.height}" H
                    </div>
                  </div>
                  <div className="bg-[#fbf9f1] p-3 rounded-xl border border-[#897267]/5 col-span-2 sm:col-span-1">
                    <div className="text-[#897267] font-semibold uppercase tracking-wider mb-1">Financial Allocation</div>
                    <div className="text-sm font-bold text-[#16a34a]">${activeProject.budget.toLocaleString()}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans-inter border-t border-[#897267]/10 pt-5">
                  <div className="space-y-1.5">
                    <span className="text-[#897267] font-semibold uppercase tracking-wider">Appliance Specification:</span>
                    <div className="text-sm font-bold text-[#141643] flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-base text-[#585a8a]">kitchen</span>
                      {activeProject.applianceStyle}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[#897267] font-semibold uppercase tracking-wider">Primary Surface Stone:</span>
                    <div className="text-sm font-bold text-[#141643] flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-base text-[#DB7233]">countertops</span>
                      {activeProject.materialSelection.countertop}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setActiveScreen('generate-report')}
                    className="flex-1 btn-primary py-3 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">auto_awesome</span>
                    Configure & Run Automation Report
                  </button>
                  <button
                    onClick={() => setActiveScreen('upload')}
                    className="btn-secondary py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">upload_file</span>
                    Upload Specs
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-[#897267]">
                No projects found. Please create one to initialize workspace context.
              </div>
            )}
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button
              onClick={() => setActiveScreen('upload')}
              className="bg-white p-4 rounded-xl border border-[#897267]/15 hover:border-[#DB7233] transition-all text-center elevation-1 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#007f9f]/10 text-[#007f9f] flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-lg">upload_file</span>
              </div>
              <span className="text-xs font-semibold font-display-manrope text-[#141643] block">Upload CSV</span>
            </button>

            <button
              onClick={() => setActiveScreen('master-sheets')}
              className="bg-white p-4 rounded-xl border border-[#897267]/15 hover:border-[#DB7233] transition-all text-center elevation-1 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#585a8a]/10 text-[#585a8a] flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-lg">table_view</span>
              </div>
              <span className="text-xs font-semibold font-display-manrope text-[#141643] block">Part Catalogs</span>
            </button>

            <button
              onClick={() => setActiveScreen('generated-reports')}
              className="bg-white p-4 rounded-xl border border-[#897267]/15 hover:border-[#DB7233] transition-all text-center elevation-1 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-lg">history</span>
              </div>
              <span className="text-xs font-semibold font-display-manrope text-[#141643] block">Report Queue</span>
            </button>

            <button
              onClick={() => setActiveScreen('settings')}
              className="bg-white p-4 rounded-xl border border-[#897267]/15 hover:border-[#DB7233] transition-all text-center elevation-1 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#897267]/10 text-[#897267] flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-lg">tune</span>
              </div>
              <span className="text-xs font-semibold font-display-manrope text-[#141643] block">Config Rules</span>
            </button>
          </div>
        </div>

        {/* Right 5 Columns: Distribution Charting & Activity Stream */}
        <div className="lg:col-span-5 space-y-8">
          {/* Spatial Design Metrics Chart Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 space-y-5" id="dashboard-metrics-chart-card">
            <div className="flex items-center gap-2 border-b border-[#897267]/10 pb-4">
              <span className="material-symbols-outlined text-[#585a8a]">query_stats</span>
              <h3 className="font-display-manrope font-extrabold text-base text-[#141643]">
                Design Volume Analytics
              </h3>
            </div>

            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#897267] uppercase tracking-wider">
                Kitchen Geometry Distribution
              </div>
              
              {/* Beautiful custom inline SVG layout distribution bar charts */}
              <div className="space-y-3.5 font-sans-inter">
                {Object.entries(layoutCounts).map(([layout, count]) => {
                  const countNum = count as number;
                  const percentage = ((countNum / (totalLayouts || 1)) * 100).toFixed(0);
                  return (
                    <div key={layout} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#141643]">{layout} Shape</span>
                        <span className="text-[#897267]">{countNum} ({percentage}%)</span>
                      </div>
                      <div className="w-full bg-[#f0eee6] h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#DB7233] h-full rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Status Donut Chart (Bespoke SVG) */}
              <div className="pt-4 border-t border-[#897267]/10">
                <div className="text-xs font-semibold text-[#897267] uppercase tracking-wider mb-3">
                  Workspace Project Status Matrix
                </div>
                <div className="flex items-center justify-around gap-4 font-sans-inter">
                  <svg width="100" height="100" className="rotate-[-90deg]">
                    <circle cx="50" cy="50" r="38" fill="transparent" stroke="#f0eee6" strokeWidth="12" />
                    {/* Visualizing 3 distinct state zones */}
                    <circle cx="50" cy="50" r="38" fill="transparent" stroke="#16a34a" strokeWidth="12"
                      strokeDasharray="238.76" strokeDashoffset={238.76 - (238.76 * ((statusCounts['Completed'] as number) || 0) / (totalProjects || 1))} />
                  </svg>
                  <div className="grid grid-cols-1 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a]"></span>
                      <span className="text-[#564339]">Completed ({statusCounts['Completed'] || 0})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#007f9f]"></span>
                      <span className="text-[#564339]">Validated/Uploaded ({statusCounts['Validated'] || 0})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#897267]"></span>
                      <span className="text-[#564339]">Other ({totalProjects - (statusCounts['Completed'] || 0) - (statusCounts['Validated'] || 0)})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 space-y-4" id="dashboard-activity-timeline-card">
            <h3 className="font-display-manrope font-extrabold text-base text-[#141643] border-b border-[#897267]/10 pb-4">
              Recent Engineering Events
            </h3>
            
            <div className="space-y-4 max-h-[290px] overflow-y-auto custom-scrollbar relative pl-2 font-sans-inter">
              {/* Event 1 */}
              <div className="flex gap-4 timeline-item relative">
                <div className="timeline-line w-8 h-8 rounded-full bg-[#16a34a]/10 text-[#16a34a] flex items-center justify-center shrink-0 z-10">
                  <span className="material-symbols-outlined text-base">check_circle</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#141643]">Report Generated successfully</div>
                  <div className="text-[11px] text-[#897267] mt-0.5">Pacific Heights Penthouse spec validated</div>
                  <span className="text-[10px] font-mono text-[#897267]/70 block mt-1">Today, 10:42 AM</span>
                </div>
              </div>

              {/* Event 2 */}
              <div className="flex gap-4 timeline-item relative">
                <div className="timeline-line w-8 h-8 rounded-full bg-[#007f9f]/10 text-[#007f9f] flex items-center justify-center shrink-0 z-10">
                  <span className="material-symbols-outlined text-base">table_rows</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#141643]">Premium Cabinet Specs uploaded</div>
                  <div className="text-[11px] text-[#897267] mt-0.5">MS-CAB-001 updated with 8 inventory items</div>
                  <span className="text-[10px] font-mono text-[#897267]/70 block mt-1">Yesterday, 3:15 PM</span>
                </div>
              </div>

              {/* Event 3 */}
              <div className="flex gap-4 timeline-item relative">
                <div className="timeline-line w-8 h-8 rounded-full bg-[#ba1a1a]/10 text-[#ba1a1a] flex items-center justify-center shrink-0 z-10">
                  <span className="material-symbols-outlined text-base">error</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#141643]">Critical safety clearance failure</div>
                  <div className="text-[11px] text-[#897267] mt-0.5">Manhattan project cooktop clearance margin too small</div>
                  <span className="text-[10px] font-mono text-[#897267]/70 block mt-1">July 4, 11:20 AM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
