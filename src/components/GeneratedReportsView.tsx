import React, { useEffect } from 'react';
import { GeneratedReport, ActiveScreen } from '../types';

interface GeneratedReportsViewProps {
  reports: GeneratedReport[];
  onUpdateReport: (report: GeneratedReport) => void;
  setSelectedReportId: (id: string) => void;
  setActiveScreen: (screen: ActiveScreen) => void;
}

export const GeneratedReportsView: React.FC<GeneratedReportsViewProps> = ({
  reports,
  onUpdateReport,
  setSelectedReportId,
  setActiveScreen,
}) => {

  // Simulate progress of any report with "Processing" status
  useEffect(() => {
    const processingReports = reports.filter((r) => r.status === 'Processing');
    if (processingReports.length === 0) return;

    const interval = setInterval(() => {
      processingReports.forEach((report) => {
        const nextProgress = report.progress + Math.floor(Math.random() * 20) + 10;
        if (nextProgress >= 100) {
          // Complete report
          onUpdateReport({
            ...report,
            status: 'Completed',
            progress: 100,
          });
        } else {
          // Update progress
          onUpdateReport({
            ...report,
            progress: nextProgress,
          });
        }
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [reports, onUpdateReport]);

  const handleViewReport = (report: GeneratedReport) => {
    setSelectedReportId(report.id);
    setActiveScreen('report-preview');
  };

  const handleDownload = (report: GeneratedReport, format: 'PDF' | 'EXCEL') => {
    alert(`Compiling high-resolution ${format} output for "${report.projectName}".\nDownloading: ${report.name}.${format === 'PDF' ? 'pdf' : 'xlsx'}`);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="generated-reports-view">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold font-display-manrope text-[#141643]">
            Automation Report Queue
          </h2>
          <p className="text-xs text-[#897267] font-sans-inter mt-1">
            Track running compilation tasks, check validation clearances, and retrieve structural cabinet pricing outputs.
          </p>
        </div>
        <button
          onClick={() => setActiveScreen('generate-report')}
          className="btn-primary px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
          id="queue-new-report-btn"
        >
          <span className="material-symbols-outlined text-base">auto_awesome</span>
          Generate New Report
        </button>
      </div>

      {/* Main Reports Table */}
      <div className="bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#897267]/10 bg-[#fbf9f1] flex items-center justify-between">
          <span className="text-xs text-[#897267] font-semibold uppercase tracking-wider">Reports Compilations History ({reports.length})</span>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a]"></span>
            <span className="text-[11px] font-medium text-[#141643] font-sans-inter">All Core Nodes Operational</span>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-xs font-sans-inter">
            <thead>
              <tr className="bg-[#f5f4ec] text-[#141643] font-bold border-b border-[#897267]/15 uppercase tracking-wider text-[10px]">
                <th className="py-4 px-6">Report ID</th>
                <th className="py-4 px-6">Report Title & Site Context</th>
                <th className="py-4 px-6">Date Created</th>
                <th className="py-4 px-6">Safety Clearance Check</th>
                <th className="py-4 px-6">Compilation Status</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reports.map((rep) => (
                <tr key={rep.id} className="hover:bg-[#fbf9f1]/40 transition-colors">
                  <td className="py-4 px-6 font-mono text-gray-400 font-bold">{rep.id}</td>
                  <td className="py-4 px-6">
                    <div className="font-bold text-[#141643] text-sm leading-tight">{rep.name}</div>
                    <div className="text-[11px] text-[#897267] mt-1 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-xs">folder</span>
                      Workspace: <strong className="text-[#564339]">{rep.projectName}</strong>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-500 font-mono">{rep.dateCreated}</td>
                  <td className="py-4 px-6">
                    {rep.status === 'Processing' ? (
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                        Evaluating Codes...
                      </span>
                    ) : rep.alerts.some((a) => a.type === 'error') ? (
                      <span className="text-[10px] text-[#ba1a1a] bg-red-50 px-2 py-1 rounded-full font-bold uppercase tracking-wider border border-red-100 flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-xs">cancel</span>
                        Critical Code Failures
                      </span>
                    ) : rep.alerts.some((a) => a.type === 'warning') ? (
                      <span className="text-[10px] text-[#994200] bg-[#ffdbca]/40 px-2 py-1 rounded-full font-bold uppercase tracking-wider border border-[#ffdbca] flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-xs">warning</span>
                        Safe with Conditions
                      </span>
                    ) : (
                      <span className="text-[10px] text-[#16a34a] bg-[#16a34a]/10 px-2 py-1 rounded-full font-bold uppercase tracking-wider border border-[#16a34a]/20 flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-xs">check_circle</span>
                        100% NKBA PASS
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    {rep.status === 'Processing' ? (
                      <div className="space-y-1.5 w-32 font-sans-inter">
                        <div className="flex justify-between text-[10px] font-bold text-[#007f9f]">
                          <span>Processing</span>
                          <span>{rep.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-[#007f9f] h-full rounded-full transition-all duration-300 animate-pulse"
                            style={{ width: `${rep.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    ) : (
                      <span className={`status-badge status-${rep.status.toLowerCase()} uppercase tracking-wider text-[10px] font-extrabold`}>
                        {rep.status}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {rep.status === 'Completed' ? (
                        <>
                          <button
                            onClick={() => handleViewReport(rep)}
                            className="bg-[#141643] text-white hover:bg-[#141643]/90 text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">visibility</span>
                            Inspect Report
                          </button>
                          
                          <button
                            onClick={() => handleDownload(rep, 'EXCEL')}
                            className="p-1.5 text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer border border-emerald-600/10"
                            title="Export Excel Spec sheet"
                          >
                            <span className="material-symbols-outlined text-base">table_view</span>
                          </button>

                          <button
                            onClick={() => handleDownload(rep, 'PDF')}
                            className="p-1.5 text-[#ba1a1a] hover:bg-red-50 rounded-lg transition-colors cursor-pointer border border-[#ba1a1a]/10"
                            title="Export Client PDF Report"
                          >
                            <span className="material-symbols-outlined text-base">picture_as_pdf</span>
                          </button>
                        </>
                      ) : rep.status === 'Failed' ? (
                        <button
                          onClick={() => handleViewReport(rep)}
                          className="bg-red-50 text-[#ba1a1a] hover:bg-red-100 border border-red-200 text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">error</span>
                          View Errors
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#897267] italic font-medium animate-pulse">Running automation...</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
