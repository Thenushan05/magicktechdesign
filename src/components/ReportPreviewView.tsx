import React, { useState } from 'react';
import { GeneratedReport, ActiveScreen } from '../types';

interface ReportPreviewViewProps {
  reports: GeneratedReport[];
  activeReportId: string;
  setActiveScreen: (screen: ActiveScreen) => void;
  onUpdateReport: (report: GeneratedReport) => void;
}

export const ReportPreviewView: React.FC<ReportPreviewViewProps> = ({
  reports,
  activeReportId,
  setActiveScreen,
  onUpdateReport,
}) => {
  const currentReport = reports.find((r) => r.id === activeReportId) || reports[0];
  const [bomFilter, setBomFilter] = useState<string>('All');
  const [localBOM, setLocalBOM] = useState<GeneratedReport['bom']>(currentReport?.bom || []);
  const [ignoredAlerts, setIgnoredAlerts] = useState<string[]>([]);

  // Sync BOM state if report changes
  React.useEffect(() => {
    if (currentReport) {
      setLocalBOM(currentReport.bom);
      setIgnoredAlerts([]);
    }
  }, [currentReport]);

  if (!currentReport) {
    return (
      <div className="p-12 text-center text-[#897267] font-sans-inter">
        Report preview is currently unavailable.
      </div>
    );
  }

  // Recalculating estimates based on local BOM edits
  const totalBOMCost = localBOM.reduce((sum, item) => sum + item.totalPrice, 0);
  const cabinetsCount = localBOM.filter((i) => i.category === 'Cabinets').reduce((sum, item) => sum + item.qty, 0);
  const slabsCount = localBOM.filter((i) => i.category === 'Countertops').reduce((sum, item) => sum + item.qty, 0);

  const handleQtyChange = (itemId: string, newQty: number) => {
    if (newQty < 0) return;
    const updatedBOM = localBOM.map((item) => {
      if (item.id === itemId) {
        return {
          ...item,
          qty: newQty,
          totalPrice: newQty * item.unitPrice,
        };
      }
      return item;
    });
    setLocalBOM(updatedBOM);
    
    // Propagate changes up to memory store
    onUpdateReport({
      ...currentReport,
      bom: updatedBOM,
    });
  };

  const toggleIgnoreAlert = (code: string) => {
    if (ignoredAlerts.includes(code)) {
      setIgnoredAlerts(ignoredAlerts.filter((c) => c !== code));
    } else {
      setIgnoredAlerts([...ignoredAlerts, code]);
    }
  };

  const activeAlerts = currentReport.alerts.filter((a) => !ignoredAlerts.includes(a.code));

  // Category classes filter
  const bomCategories = ['All', 'Cabinets', 'Countertops', 'Appliances', 'Hardware', 'Labor & Plumbing'];
  const filteredBOM = bomFilter === 'All' ? localBOM : localBOM.filter((item) => item.category === bomFilter);

  // Dynamic SVG Schematic Builder depending on Layout Type
  const renderArchitecturalSchematic = () => {
    const layout = currentReport.specs.layoutType;
    
    // Common elements: Background wall, gridlines, labels
    return (
      <svg viewBox="0 0 600 400" className="w-full h-auto bg-[#141643] rounded-2xl border border-white/10 shadow-inner select-none">
        {/* Draw blueprint gridlines */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(243, 241, 233, 0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill="url(#grid)" />

        {/* Blueprint outer boundary */}
        <rect x="15" y="15" width="570" height="370" fill="none" stroke="rgba(243, 241, 233, 0.15)" strokeWidth="1" strokeDasharray="4" />

        {/* Dynamic elements based on layout */}
        {layout === 'Island' && (
          <>
            {/* Main Back wall cabinets run */}
            <rect x="50" y="50" width="500" height="50" fill="rgba(88, 90, 138, 0.2)" stroke="#585a8a" strokeWidth="2" />
            <text x="300" y="80" fill="#f3f1e9" textAnchor="middle" className="text-[11px] font-mono font-bold tracking-widest uppercase">Back wall: Base & Tall Cabinets Run</text>

            {/* Range Cooktop on backwall */}
            <rect x="260" y="45" width="80" height="45" fill="rgba(219, 114, 51, 0.15)" stroke="#DB7233" strokeWidth="2" />
            <circle cx="300" cy="67" r="10" fill="none" stroke="#DB7233" strokeWidth="1.5" />
            <circle cx="280" cy="67" r="6" fill="none" stroke="#DB7233" strokeWidth="1.5" />
            <circle cx="320" cy="67" r="6" fill="none" stroke="#DB7233" strokeWidth="1.5" />
            <text x="300" y="32" fill="#DB7233" textAnchor="middle" className="text-[10px] font-bold font-mono">48" WOLF COOKTOP</text>

            {/* Sub-Zero Refrigerator column */}
            <rect x="50" y="45" width="60" height="55" fill="rgba(0, 127, 159, 0.2)" stroke="#007f9f" strokeWidth="2" />
            <text x="80" y="77" fill="#007f9f" textAnchor="middle" className="text-[9px] font-bold font-mono">SUB-ZERO REF</text>

            {/* Central Gathering Island */}
            <rect x="150" y="200" width="300" height="100" rx="6" fill="rgba(219, 114, 51, 0.08)" stroke="#DB7233" strokeWidth="2.5" />
            {/* Waterfall counter boundaries */}
            <line x1="150" y1="200" x2="150" y2="300" stroke="#DB7233" strokeWidth="4" />
            <line x1="450" y1="200" x2="450" y2="300" stroke="#DB7233" strokeWidth="4" />
            <text x="300" y="235" fill="#f3f1e9" textAnchor="middle" className="text-[12px] font-mono font-black uppercase tracking-wider">Calacatta Quartzite Island</text>
            <text x="300" y="250" fill="#dcc1b4" textAnchor="middle" className="text-[9px] font-semibold italic">Waterfall Edge Detail</text>

            {/* Undermount sink inside Island */}
            <rect x="220" y="260" width="70" height="30" rx="4" fill="rgba(88, 90, 138, 0.1)" stroke="#585a8a" strokeWidth="1.5" />
            <circle cx="255" cy="275" r="4" fill="none" stroke="#585a8a" strokeWidth="1.5" />
            <text x="255" y="245" fill="#585a8a" textAnchor="middle" className="text-[8px] font-bold font-mono">UNDERMOUNT SINK</text>

            {/* Clearances line dimension marker */}
            <line x1="300" y1="100" x2="300" y2="200" stroke="rgba(243, 241, 233, 0.4)" strokeWidth="1" strokeDasharray="3" />
            <polygon points="300,100 296,108 304,108" fill="rgba(243, 241, 233, 0.6)" />
            <polygon points="300,200 296,192 304,192" fill="rgba(243, 241, 233, 0.6)" />
            <text x="315" y="155" fill="#ffdbca" className="text-[10px] font-bold font-mono">48.0" CLEARANCE</text>
          </>
        )}

        {layout === 'L-Shape' && (
          <>
            {/* Corner runs */}
            {/* North run */}
            <rect x="50" y="50" width="500" height="60" fill="rgba(88, 90, 138, 0.15)" stroke="#585a8a" strokeWidth="2" />
            {/* East side run */}
            <rect x="490" y="110" width="60" height="230" fill="rgba(88, 90, 138, 0.15)" stroke="#585a8a" strokeWidth="2" />

            <text x="280" y="85" fill="#f3f1e9" textAnchor="middle" className="text-[11px] font-mono font-bold tracking-widest uppercase">Base Cabinets North Run</text>
            <text x="520" y="225" fill="#f3f1e9" textAnchor="middle" className="text-[10px] font-mono font-bold tracking-widest uppercase rotate-90 origin-center">Appliances Column East</text>

            {/* Range */}
            <rect x="220" y="45" width="80" height="55" fill="rgba(219, 114, 51, 0.1)" stroke="#DB7233" strokeWidth="2" />
            <circle cx="260" cy="72" r="8" fill="none" stroke="#DB7233" strokeWidth="1.5" />
            <text x="260" y="32" fill="#DB7233" textAnchor="middle" className="text-[9px] font-bold font-mono">COOKTOP</text>

            {/* Refrigerator */}
            <rect x="485" y="260" width="65" height="70" fill="rgba(0, 127, 159, 0.15)" stroke="#007f9f" strokeWidth="2" />
            <text x="517" y="300" fill="#007f9f" textAnchor="middle" className="text-[9px] font-bold font-mono rotate-90">REF COLUMN</text>

            {/* Sink */}
            <rect x="80" y="55" width="60" height="35" rx="3" fill="rgba(88, 90, 138, 0.1)" stroke="#585a8a" strokeWidth="1.5" />
            <text x="110" y="40" fill="#585a8a" textAnchor="middle" className="text-[8px] font-bold font-mono">SINK</text>
          </>
        )}

        {layout === 'U-Shape' && (
          <>
            {/* Left run */}
            <rect x="50" y="50" width="60" height="290" fill="rgba(88, 90, 138, 0.15)" stroke="#585a8a" strokeWidth="2" />
            {/* Back run */}
            <rect x="110" y="50" width="380" height="60" fill="rgba(88, 90, 138, 0.15)" stroke="#585a8a" strokeWidth="2" />
            {/* Right run */}
            <rect x="490" y="50" width="60" height="290" fill="rgba(88, 90, 138, 0.15)" stroke="#585a8a" strokeWidth="2" />

            <text x="300" y="85" fill="#f3f1e9" textAnchor="middle" className="text-[11px] font-mono font-bold tracking-widest uppercase">U-SHAPED PERIMETER COUNTERS</text>

            {/* Range in the center */}
            <rect x="260" y="45" width="80" height="55" fill="rgba(219, 114, 51, 0.1)" stroke="#DB7233" strokeWidth="2" />
            <circle cx="300" cy="72" r="10" fill="none" stroke="#DB7233" strokeWidth="1.5" />
            <text x="300" y="32" fill="#DB7233" textAnchor="middle" className="text-[9px] font-bold font-mono">48" RANGE STATION</text>

            {/* Sink on Left wing */}
            <rect x="55" y="160" width="50" height="70" rx="3" fill="rgba(88, 90, 138, 0.1)" stroke="#585a8a" strokeWidth="1.5" />
            <text x="35" y="195" fill="#585a8a" textAnchor="middle" className="text-[8px] font-bold font-mono rotate-270">PERIMETER SINK</text>

            {/* Fridge on Right wing */}
            <rect x="485" y="240" width="65" height="80" fill="rgba(0, 127, 159, 0.15)" stroke="#007f9f" strokeWidth="2" />
            <text x="517" y="280" fill="#007f9f" textAnchor="middle" className="text-[9px] font-bold font-mono rotate-90">REF / PANTRY</text>
          </>
        )}

        {layout === 'One-Wall' && (
          <>
            {/* Single horizontal bar */}
            <rect x="50" y="160" width="500" height="70" fill="rgba(88, 90, 138, 0.15)" stroke="#585a8a" strokeWidth="2.5" />
            <text x="300" y="140" fill="#f3f1e9" textAnchor="middle" className="text-[12px] font-mono font-black tracking-widest uppercase">One-Wall Compact Layout</text>

            {/* Appliances crowded along one horizontal axis */}
            {/* Cooktop */}
            <rect x="150" y="155" width="70" height="65" fill="rgba(219, 114, 51, 0.1)" stroke="#DB7233" strokeWidth="2" />
            <text x="185" y="130" fill="#DB7233" textAnchor="middle" className="text-[9px] font-bold font-mono">STOVE</text>

            {/* Sink */}
            <rect x="290" y="165" width="60" height="40" rx="3" fill="rgba(88, 90, 138, 0.1)" stroke="#585a8a" strokeWidth="1.5" />
            <text x="320" y="130" fill="#585a8a" textAnchor="middle" className="text-[8px] font-bold font-mono">SINK</text>

            {/* Fridge */}
            <rect x="420" y="155" width="60" height="75" fill="rgba(0, 127, 159, 0.15)" stroke="#007f9f" strokeWidth="2" />
            <text x="450" y="130" fill="#007f9f" textAnchor="middle" className="text-[9px] font-bold font-mono">COMPACT REF</text>
          </>
        )}

        {/* Blueprint watermark */}
        <text x="570" y="375" fill="rgba(243, 241, 233, 0.3)" textAnchor="end" className="text-[10px] font-mono tracking-widest uppercase">MagickTech Engine v2.4</text>
      </svg>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in" id="report-preview-view">
      {/* Detail header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => setActiveScreen('generated-reports')}
            className="text-xs font-bold text-[#897267] hover:text-[#141643] flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            Back to Queue
          </button>
          <h2 className="text-2xl font-extrabold font-display-manrope text-[#141643] mt-2">
            Interactive Blueprint Spec Preview
          </h2>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => alert('PDF report printed successfully.')}
            className="btn-secondary px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">picture_as_pdf</span>
            Print Client PDF
          </button>
          <button
            onClick={() => alert('Excel spreadsheet downloaded.')}
            className="btn-primary px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">grid_on</span>
            Export Excel Matrix
          </button>
        </div>
      </div>

      {/* Meta Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="preview-summary-bar">
        <div className="bg-[#141643] p-4 rounded-xl text-[#f3f1e9] border border-white/5">
          <span className="text-[10px] text-[#ffdbca] uppercase tracking-wider font-bold">Total Estimates Sum</span>
          <div className="text-lg font-black font-display-manrope mt-1 text-[#ffb690]">${totalBOMCost.toLocaleString()}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#897267]/15">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Cabinets Count</span>
          <div className="text-lg font-black font-display-manrope mt-1 text-[#141643]">{cabinetsCount} Modules</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#897267]/15">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Countertop Slabs</span>
          <div className="text-lg font-black font-display-manrope mt-1 text-[#141643]">{slabsCount} Slabs Required</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#897267]/15">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Connected Utility Load</span>
          <div className="text-lg font-black font-display-manrope mt-1 text-amber-700">{currentReport.specs.totalPowerLoadKw} kW Max</div>
        </div>
      </div>

      {/* Split layout: Alerts & Blueprint CAD rendering */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5 columns: Compliance check / alerts */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 space-y-4">
            <h3 className="font-display-manrope font-extrabold text-sm text-[#141643] border-b border-[#897267]/10 pb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#ba1a1a]">gavel</span>
              NKBA Code & Clearance Evaluation
            </h3>

            {/* List of active alerts */}
            <div className="space-y-4 max-h-[340px] overflow-y-auto custom-scrollbar font-sans-inter text-xs">
              {activeAlerts.length > 0 ? (
                activeAlerts.map((alert) => (
                  <div
                    key={alert.code}
                    className={`p-4 rounded-xl border flex gap-3.5 relative ${
                      alert.type === 'error'
                        ? 'bg-red-50/50 border-red-200 text-red-950'
                        : alert.type === 'warning'
                        ? 'bg-[#ffdbca]/20 border-[#ffdbca] text-[#783200]'
                        : 'bg-blue-50/30 border-blue-200 text-blue-950'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-xl shrink-0 mt-0.5 ${
                      alert.type === 'error' ? 'text-[#ba1a1a]' : alert.type === 'warning' ? 'text-[#ba591b]' : 'text-blue-600'
                    }`}>
                      {alert.type === 'error' ? 'cancel' : alert.type === 'warning' ? 'warning' : 'info'}
                    </span>

                    <div className="space-y-1.5 pr-12">
                      <div className="font-mono text-[10px] uppercase tracking-wider font-bold opacity-70">{alert.code}</div>
                      <p className="text-xs leading-relaxed font-semibold">{alert.message}</p>
                    </div>

                    {/* Ignore action */}
                    <button
                      onClick={() => toggleIgnoreAlert(alert.code)}
                      className="absolute right-3 top-3 p-1 rounded hover:bg-black/5 text-gray-400 hover:text-gray-700 cursor-pointer"
                      title="Clear / Bypass Code Alert"
                    >
                      <span className="material-symbols-outlined text-base">verified_user</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center border border-dashed border-[#16a34a]/30 text-[#16a34a] bg-[#16a34a]/5 rounded-xl">
                  <span className="material-symbols-outlined text-2xl mb-1.5">check_circle</span>
                  <p className="font-bold">Compliance Checklist 100% Cleared!</p>
                  <p className="text-[11px] mt-1 opacity-80">This specific layout aligns fully with standard NKBA regulations.</p>
                </div>
              )}

              {ignoredAlerts.length > 0 && (
                <div className="pt-2">
                  <button
                    onClick={() => setIgnoredAlerts([])}
                    className="text-[11px] font-bold text-[#DB7233] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">history</span>
                    Restore {ignoredAlerts.length} bypassed warning alerts
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 7 columns: Exquisite Blueprint Drawing panel */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#897267]/10 pb-4">
            <div>
              <h3 className="font-display-manrope font-extrabold text-sm text-[#141643]">
                Architectural 2D Schematic Plan
              </h3>
              <p className="text-[10px] text-gray-400 font-medium">Auto-generated layout vector based on active specifications</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono bg-gray-100 px-2.5 py-1 rounded-lg">
              <span className="text-[#897267]">Layout:</span>
              <strong className="text-[#141643] uppercase">{currentReport.specs.layoutType}</strong>
            </div>
          </div>

          {/* Blueprint plan SVG */}
          {renderArchitecturalSchematic()}
        </div>
      </div>

      {/* Bill of Materials Sheet Estimator */}
      <div className="bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden" id="report-bom-matrix">
        <div className="px-6 py-4 border-b border-[#897267]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#fbf9f1]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#DB7233]">request_quote</span>
            <h3 className="font-display-manrope font-extrabold text-sm text-[#141643]">
              BOM Quantities and Estimator Table
            </h3>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 font-sans-inter">
            {bomCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setBomFilter(cat)}
                className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  bomFilter === cat
                    ? 'bg-[#141643] text-white border-[#141643]'
                    : 'bg-white text-[#897267] border-[#897267]/20 hover:bg-[#fbf9f1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-xs font-sans-inter">
            <thead>
              <tr className="bg-[#f5f4ec] text-[#141643] font-bold border-b border-[#897267]/15 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-6">Part Code</th>
                <th className="py-3 px-6">Description Specification</th>
                <th className="py-3 px-6">Classification</th>
                <th className="py-3 px-6 text-center w-36">Quantity Override</th>
                <th className="py-3 px-6 text-right">Unit Net ($)</th>
                <th className="py-3 px-6 text-right">Extended Value ($)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredBOM.length > 0 ? (
                filteredBOM.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-6 font-mono font-bold text-gray-400">{item.itemCode}</td>
                    <td className="py-3 px-6 text-[#141643] font-medium">{item.description}</td>
                    <td className="py-3 px-6">
                      <span className="text-[9px] font-bold bg-[#f0eee6] text-[#564339] px-2.5 py-0.5 rounded uppercase tracking-wider">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleQtyChange(item.id, item.qty - 1)}
                          className="w-7 h-7 rounded bg-gray-100 hover:bg-gray-200 text-[#141643] font-bold flex items-center justify-center cursor-pointer transition-colors"
                        >
                          -
                        </button>
                        <span className="font-bold text-sm w-8">{item.qty}</span>
                        <button
                          onClick={() => handleQtyChange(item.id, item.qty + 1)}
                          className="w-7 h-7 rounded bg-gray-100 hover:bg-gray-200 text-[#141643] font-bold flex items-center justify-center cursor-pointer transition-colors"
                        >
                          +
                        </button>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">{item.unit}</span>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-right font-mono text-gray-600">${item.unitPrice.toLocaleString()}</td>
                    <td className="py-3 px-6 text-right font-mono font-black text-[#141643]">${item.totalPrice.toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 px-6 text-center text-[#897267] font-medium border-b border-dashed border-gray-100">
                    No estimate lines listed in this category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Totals panel bar */}
        <div className="bg-[#141643] p-5 border-t border-[#897267]/15 flex justify-between items-center text-white">
          <span className="text-xs uppercase tracking-[0.15em] font-bold text-[#ffdbca]">Total Net Value Estimates</span>
          <span className="font-display-manrope font-extrabold text-2xl text-[#ffb690]">${totalBOMCost.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
