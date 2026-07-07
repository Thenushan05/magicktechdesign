import React, { useState, useEffect } from 'react';
import { Project, GeneratedReport } from '../types';

interface GenerateReportViewProps {
  projects: Project[];
  activeProjectId: string;
  onGenerateReport: (newReport: GeneratedReport) => void;
  setActiveScreen: (screen: 'dashboard' | 'projects' | 'upload' | 'master-sheets' | 'generate-report' | 'generated-reports' | 'report-preview' | 'settings') => void;
}

export const GenerateReportView: React.FC<GenerateReportViewProps> = ({
  projects,
  activeProjectId,
  onGenerateReport,
  setActiveScreen,
}) => {
  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  // Form states matching activeProject context
  const [reportTitle, setReportTitle] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('Full Technical Executive Summary');
  const [layoutType, setLayoutType] = useState<any>('Island');
  const [length, setLength] = useState(240);
  const [width, setWidth] = useState(180);
  const [height, setHeight] = useState(108);
  const [applianceStyle, setApplianceStyle] = useState<any>('Integrated Panel Ready');
  const [cabinetFinish, setCabinetFinish] = useState('');
  const [countertop, setCountertop] = useState('');
  const [includeRender, setIncludeRender] = useState(true);
  const [autoCheckClearances, setAutoCheckClearances] = useState(true);

  // Sync state whenever the activeProject changes
  useEffect(() => {
    if (activeProject) {
      setReportTitle(`${activeProject.name} - Design Automation Specs v${activeProject.reportsCount + 1}`);
      setLayoutType(activeProject.dimensions.layoutType);
      setLength(activeProject.dimensions.length);
      setWidth(activeProject.dimensions.width);
      setHeight(activeProject.dimensions.height);
      setApplianceStyle(activeProject.applianceStyle);
      setCabinetFinish(activeProject.materialSelection.cabinetFinish);
      setCountertop(activeProject.materialSelection.countertop);
    }
  }, [activeProject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle || !activeProject) return;

    // Create high-quality simulated report content based on state parameters!
    // If layout is L-Shape or Compact (e.g. length < 120), we simulate some clearance alerts!
    const isCompact = length < 130;
    const isMinimalist = applianceStyle === 'Minimalist';

    const mockAlerts: GeneratedReport['alerts'] = [];
    if (isCompact) {
      mockAlerts.push({
        type: 'error',
        code: 'E-CLR-101',
        message: `EXTREME CRITICAL CLEARANCE VIOLATION. Kitchen length (${length} inches) is insufficient for high-density counter layout. Landing spaces block sink flow.`
      });
      mockAlerts.push({
        type: 'warning',
        code: 'W-VENT-501',
        message: 'Range ventilation space is less than 3 inches from primary back wall spacer column.'
      });
    } else {
      mockAlerts.push({
        type: 'warning',
        code: 'W-CLR-102',
        message: 'Refrigerator Column door swing overlaps adjacent cabinet drawer handles by 1.25". Clearances verified safe with hinge stops.'
      });
      mockAlerts.push({
        type: 'info',
        code: 'I-POW-204',
        message: 'Total combined electrical load computed at 14.8kW. Direct 50A breaker lines required.'
      });
    }

    // Generate BOM list automatically based on the length, countertop selection, and style choices!
    const baseCabinetCount = Math.floor(length / 30);
    const premiumFactor = countertop.toLowerCase().includes('quartzite') || countertop.toLowerCase().includes('marble') ? 5800 : 1950;
    
    const mockBOM: GeneratedReport['bom'] = [
      { id: 'BOM-101', itemCode: 'CAB-B24', description: `Base Cabinet 2-Drawer - ${cabinetFinish}`, qty: baseCabinetCount, unit: 'EA', unitPrice: 720, totalPrice: baseCabinetCount * 720, category: 'Cabinets' },
      { id: 'BOM-102', itemCode: 'CAB-B36', description: `Base Cabinet 3-Drawer - ${cabinetFinish}`, qty: 2, unit: 'EA', unitPrice: 930, totalPrice: 1860, category: 'Cabinets' },
      { id: 'BOM-103', itemCode: 'SLB-PREM', description: `${countertop} Premium Slab (2cm)`, qty: 3, unit: 'Slab', unitPrice: premiumFactor, totalPrice: 3 * premiumFactor, category: 'Countertops' },
      { id: 'BOM-104', itemCode: 'DEC3650RID', description: 'Sub-Zero Refrigerator Column 36" (Panel Ready)', qty: 1, unit: 'EA', unitPrice: 10800, totalPrice: 10800, category: 'Appliances' },
      { id: 'BOM-105', itemCode: 'DW2450', description: 'Cove Premium Dishwasher 24" (Panel Ready)', qty: 1, unit: 'EA', unitPrice: 2450, totalPrice: 2450, category: 'Appliances' }
    ];

    const newReport: GeneratedReport = {
      id: `REP-2026-0${Math.floor(Math.random() * 900) + 100}`,
      projectId: activeProject.id,
      projectName: activeProject.name,
      name: reportTitle,
      status: 'Processing',
      dateCreated: new Date().toISOString().split('T')[0],
      progress: 0,
      excelUrl: '#excel-download',
      pdfUrl: '#pdf-download',
      alerts: mockAlerts,
      bom: mockBOM,
      specs: {
        cabinetStyle: cabinetFinish,
        counterMaterial: countertop,
        layoutType: layoutType,
        backsplash: 'Full Height Matching Slab',
        edgeProfile: '2.5" Custom Mitered Waterfall',
        clearanceStatus: isCompact ? 'CRITICAL CLEARANCE FAIL' : 'PASS WITH COMPENSATIONS',
        totalPowerLoadKw: isCompact ? 9.6 : 14.8
      }
    };

    onGenerateReport(newReport);
    setActiveScreen('generated-reports');
  };

  return (
    <div className="space-y-6 animate-fade-in" id="generate-report-view">
      {/* View Header */}
      <div>
        <h2 className="text-2xl font-extrabold font-display-manrope text-[#141643]">
          Generate Automated Design Report
        </h2>
        <p className="text-xs text-[#897267] font-sans-inter mt-1">
          Input room parameters and select specific spec sheet filters to analyze fire safety, door clearance sweeps, and generate bills of materials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Setup form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden">
          <div className="px-6 py-4 border-b border-[#897267]/10 bg-[#fbf9f1] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#DB7233] text-lg">tune</span>
              <span className="font-display-manrope font-extrabold text-xs text-[#141643] uppercase tracking-wider">Report Specifications Form</span>
            </div>
            {activeProject && (
              <span className="text-[10px] font-bold text-[#897267] uppercase bg-white px-2 py-1 rounded border border-[#897267]/20">
                Context: {activeProject.name}
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6 font-sans-inter text-xs">
            {/* Report Title & Template */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[#564339] font-bold">Report Name / Description *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sausalito Modern Loft - Kitchen Spec v1"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                  id="report-name-input"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[#564339] font-bold">Client Report Template</label>
                <select
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none cursor-pointer"
                >
                  <option value="Full Technical Executive Summary">Full Technical Executive Summary</option>
                  <option value="BOM & Architectural Pricing Schedule">BOM & Architectural Pricing Schedule</option>
                  <option value="Safety & Clearance Audit Check">Safety & Clearance Audit Check</option>
                </select>
              </div>
            </div>

            {/* Room Geometry overrides */}
            <div className="border-t border-[#897267]/15 pt-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#141643] font-display-manrope font-bold text-xs uppercase tracking-wider">Envelope Geometry Context</span>
                <span className="text-[10px] text-[#897267] italic">Override dimensions as needed for this run</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Layout Type</label>
                  <select
                    value={layoutType}
                    onChange={(e) => setLayoutType(e.target.value as any)}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
                  >
                    {['L-Shape', 'U-Shape', 'G-Shape', 'Galley', 'One-Wall', 'Island'].map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Length (in)</label>
                  <input
                    type="number"
                    min={60}
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3 py-2 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Width (in)</label>
                  <input
                    type="number"
                    min={60}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3 py-2 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Height (in)</label>
                  <input
                    type="number"
                    min={80}
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3 py-2 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Materials and finishes overrides */}
            <div className="border-t border-[#897267]/15 pt-5 space-y-4">
              <span className="text-[#141643] font-display-manrope font-bold text-xs uppercase tracking-wider block">Cabinet Finishes & Stones</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Appliance Vibe</label>
                  <select
                    value={applianceStyle}
                    onChange={(e) => setApplianceStyle(e.target.value as any)}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
                  >
                    {['Professional Stainless', 'Integrated Panel Ready', 'Retro', 'Black Stainless', 'Minimalist'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Wood Finishes</label>
                  <input
                    type="text"
                    value={cabinetFinish}
                    onChange={(e) => setCabinetFinish(e.target.value)}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3 py-2 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Countertop Slab</label>
                  <input
                    type="text"
                    value={countertop}
                    onChange={(e) => setCountertop(e.target.value)}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3 py-2 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Automation parameters */}
            <div className="border-t border-[#897267]/15 pt-5 space-y-3">
              <span className="text-[#141643] font-display-manrope font-bold text-xs uppercase tracking-wider block">Advanced Automation Options</span>
              
              <div className="space-y-2 text-xs">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeRender}
                    onChange={(e) => setIncludeRender(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-[#dcc1b4] text-[#DB7233] focus:ring-[#DB7233] cursor-pointer"
                  />
                  <div>
                    <span className="font-bold text-[#141643] block">Include High-Resolution Kitchen Layout Blueprint Sketch</span>
                    <span className="text-[11px] text-[#897267]">Generates high-fidelity dimensional SVG rendering based on layout.</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer select-none pt-2">
                  <input
                    type="checkbox"
                    checked={autoCheckClearances}
                    onChange={(e) => setAutoCheckClearances(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-[#dcc1b4] text-[#DB7233] focus:ring-[#DB7233] cursor-pointer"
                  />
                  <div>
                    <span className="font-bold text-[#141643] block">Auto-Verify Local Clearance Building Codes</span>
                    <span className="text-[11px] text-[#897267]">Queries safety metrics automatically against NKBA guidelines.</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-5 border-t border-[#897267]/10">
              <button
                type="button"
                onClick={() => setActiveScreen('dashboard')}
                className="btn-secondary px-6 py-3 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary px-6 py-3 text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
                id="generate-report-submit-btn"
              >
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                Launch Automation Queue
              </button>
            </div>
          </form>
        </div>

        {/* Right 5 Columns: Technical validation cues */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#141643] p-6 rounded-2xl text-[#f3f1e9] border border-white/10 space-y-4">
            <h4 className="font-display-manrope font-extrabold text-sm text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffb690]">science</span>
              Design Rule clearance engine
            </h4>
            <p className="text-xs text-[#f3f1e9]/80 leading-relaxed font-sans-inter">
              The MagickTech Automation system analyzes cabinet spatial allocations and appliances using structural clearance models. It executes rule validations:
            </p>

            <ul className="space-y-3 font-sans-inter text-xs text-[#dcc1b4] pl-2">
              <li className="flex gap-2">
                <span className="text-[#DB7233] font-bold">•</span>
                <div>
                  <strong>Range Fire Buffer</strong>: Clearance check above stove range (min 30" to combustibles).
                </div>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DB7233] font-bold">•</span>
                <div>
                  <strong>Work Triangle Perimeter</strong>: Distance between cooktop, sink, and refrigerator (between 12ft and 26ft).
                </div>
              </li>
              <li className="flex gap-2">
                <span className="text-[#DB7233] font-bold">•</span>
                <div>
                  <strong>Landing Space Areas</strong>: Minimum countertop sizes to the sides of appliances.
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
