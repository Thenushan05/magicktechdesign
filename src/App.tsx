import React, { useState, useEffect } from 'react';
import { ActiveScreen, Project, MasterSheet, GeneratedReport, MappingProfile, SettingsConfig } from './types';
import {
  initialProjects,
  initialMasterSheets,
  initialMappingProfiles,
  initialGeneratedReports,
  initialSettings,
} from './data';

import { Sidebar } from './components/Sidebar';
import { TopNavBar } from './components/TopNavBar';
import { DashboardView } from './components/DashboardView';
import { ProjectsView } from './components/ProjectsView';
import { UploadView } from './components/UploadView';
import { MasterSheetsView } from './components/MasterSheetsView';
import { GenerateReportView } from './components/GenerateReportView';
import { GeneratedReportsView } from './components/GeneratedReportsView';
import { ReportPreviewView } from './components/ReportPreviewView';
import { SettingsView } from './components/SettingsView';

export default function App() {
  // --- Persistent States from LocalStorage ---
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('magick_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [sheets, setSheets] = useState<MasterSheet[]>(() => {
    const saved = localStorage.getItem('magick_master_sheets');
    return saved ? JSON.parse(saved) : initialMasterSheets;
  });

  const [mappingProfiles, setMappingProfiles] = useState<MappingProfile[]>(() => {
    const saved = localStorage.getItem('magick_mapping_profiles');
    return saved ? JSON.parse(saved) : initialMappingProfiles;
  });

  const [reports, setReports] = useState<GeneratedReport[]>(() => {
    const saved = localStorage.getItem('magick_reports');
    return saved ? JSON.parse(saved) : initialGeneratedReports;
  });

  const [settings, setSettings] = useState<SettingsConfig>(() => {
    const saved = localStorage.getItem('magick_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  // --- Active Environment Context ---
  const [activeProjectId, setActiveProjectId] = useState<string>(() => {
    const saved = localStorage.getItem('magick_active_project_id');
    return saved && JSON.parse(saved) ? JSON.parse(saved) : (initialProjects[0]?.id || '');
  });

  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string>(initialGeneratedReports[0]?.id || '');

  // --- Synchronization Effects ---
  useEffect(() => {
    localStorage.setItem('magick_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('magick_master_sheets', JSON.stringify(sheets));
  }, [sheets]);

  useEffect(() => {
    localStorage.setItem('magick_mapping_profiles', JSON.stringify(mappingProfiles));
  }, [mappingProfiles]);

  useEffect(() => {
    localStorage.setItem('magick_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('magick_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('magick_active_project_id', JSON.stringify(activeProjectId));
  }, [activeProjectId]);

  // --- State Updaters ---

  // Projects callbacks
  const handleAddProject = (newProject: Project) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  const handleUpdateProject = (updatedProject: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updatedProject.id ? updatedProject : p)));
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project? All associated metadata records will be cleared.')) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (activeProjectId === id) {
        const remaining = projects.filter((p) => p.id !== id);
        setActiveProjectId(remaining[0]?.id || '');
      }
    }
  };

  const handleIncrementFileCount = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, filesCount: p.filesCount + 1 } : p))
    );
  };

  // Master sheets callbacks
  const handleUpdateSheetRow = (sheetId: string, rowIndex: number, updatedRow: Record<string, any>) => {
    setSheets((prev) =>
      prev.map((sheet) => {
        if (sheet.id === sheetId) {
          const newRows = [...sheet.rows];
          newRows[rowIndex] = updatedRow;
          return {
            ...sheet,
            rows: newRows,
            dateUpdated: new Date().toISOString().split('T')[0],
          };
        }
        return sheet;
      })
    );
  };

  const handleAddSheetRow = (sheetId: string, newRow: Record<string, any>) => {
    setSheets((prev) =>
      prev.map((sheet) => {
        if (sheet.id === sheetId) {
          return {
            ...sheet,
            rows: [newRow, ...sheet.rows],
            dateUpdated: new Date().toISOString().split('T')[0],
          };
        }
        return sheet;
      })
    );
  };

  const handleDeleteSheetRow = (sheetId: string, rowIndex: number) => {
    setSheets((prev) =>
      prev.map((sheet) => {
        if (sheet.id === sheetId) {
          return {
            ...sheet,
            rows: sheet.rows.filter((_, idx) => idx !== rowIndex),
            dateUpdated: new Date().toISOString().split('T')[0],
          };
        }
        return sheet;
      })
    );
  };

  // Mapping profile callback
  const handleAddMappingProfile = (profile: MappingProfile) => {
    setMappingProfiles((prev) => [profile, ...prev]);
  };

  // Spec importer callback
  const handleImportRows = (
    category: 'Cabinets' | 'Appliances' | 'Materials' | 'Assemblies',
    importedRows: Array<Record<string, any>>
  ) => {
    setSheets((prev) =>
      prev.map((sheet) => {
        if (sheet.category === category) {
          return {
            ...sheet,
            rows: [...importedRows, ...sheet.rows],
            dateUpdated: new Date().toISOString().split('T')[0],
          };
        }
        return sheet;
      })
    );
  };

  // Generated reports callbacks
  const handleAddReport = (newReport: GeneratedReport) => {
    setReports((prev) => [newReport, ...prev]);
    // Increment reportsCount of active project
    setProjects((prev) =>
      prev.map((p) => (p.id === activeProjectId ? { ...p, reportsCount: p.reportsCount + 1 } : p))
    );
  };

  const handleUpdateReport = (updatedReport: GeneratedReport) => {
    setReports((prev) => prev.map((r) => (r.id === updatedReport.id ? updatedReport : r)));
  };

  // Settings Callback
  const handleUpdateSettings = (updatedSettings: SettingsConfig) => {
    setSettings(updatedSettings);
  };

  // --- Render Active Screen Router ---
  const renderContent = () => {
    switch (activeScreen) {
      case 'dashboard':
        return (
          <DashboardView
            projects={projects}
            reports={reports}
            sheets={sheets}
            activeProjectId={activeProjectId}
            setActiveScreen={setActiveScreen}
            setActiveProjectId={setActiveProjectId}
          />
        );
      case 'projects':
        return (
          <ProjectsView
            projects={projects}
            activeProjectId={activeProjectId}
            setActiveProjectId={setActiveProjectId}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
          />
        );
      case 'upload':
        return (
          <UploadView
            projects={projects}
            activeProjectId={activeProjectId}
            mappingProfiles={mappingProfiles}
            onAddMappingProfile={handleAddMappingProfile}
            onImportRows={handleImportRows}
            onIncrementFileCount={handleIncrementFileCount}
          />
        );
      case 'master-sheets':
        return (
          <MasterSheetsView
            sheets={sheets}
            onUpdateSheetRow={handleUpdateSheetRow}
            onAddSheetRow={handleAddSheetRow}
            onDeleteSheetRow={handleDeleteSheetRow}
          />
        );
      case 'generate-report':
        return (
          <GenerateReportView
            projects={projects}
            activeProjectId={activeProjectId}
            onGenerateReport={handleAddReport}
            setActiveScreen={setActiveScreen}
          />
        );
      case 'generated-reports':
        return (
          <GeneratedReportsView
            reports={reports}
            onUpdateReport={handleUpdateReport}
            setSelectedReportId={setSelectedReportId}
            setActiveScreen={setActiveScreen}
          />
        );
      case 'report-preview':
        return (
          <ReportPreviewView
            reports={reports}
            activeReportId={selectedReportId}
            setActiveScreen={setActiveScreen}
            onUpdateReport={handleUpdateReport}
          />
        );
      case 'settings':
        return (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        );
      default:
        return <div className="p-12 text-center text-[#897267]">Select a screen from the sidebar.</div>;
    }
  };

  return (
    <div className="min-h-screen flex text-[#1b1c17] bg-[#FFFDF5] font-sans-inter">
      {/* 1. Sidebar Nav */}
      <Sidebar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* 2. Main Workstage Content Column */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {/* Top Header Selector & Status */}
        <TopNavBar
          projects={projects}
          activeProjectId={activeProjectId}
          setActiveProjectId={setActiveProjectId}
          onNotificationClick={() => {
            setActiveScreen('generated-reports');
            alert('Opening Report queue to inspect code compliance alerts.');
          }}
          onGenerateClick={() => setActiveScreen('generate-report')}
        />

        {/* Dynamic Screen Area */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto pb-16">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
