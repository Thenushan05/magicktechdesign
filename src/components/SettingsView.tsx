import React, { useState } from 'react';
import { SettingsConfig } from '../types';

interface SettingsViewProps {
  settings: SettingsConfig;
  onUpdateSettings: (settings: SettingsConfig) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const [localSettings, setLocalSettings] = useState<SettingsConfig>({ ...settings });
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({ ...localSettings });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 4000);
  };

  const handleChange = (field: keyof SettingsConfig, value: any) => {
    setLocalSettings((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in" id="settings-view">
      {/* View Header */}
      <div>
        <h2 className="text-2xl font-extrabold font-display-manrope text-[#141643]">
          Platform Configuration & Rules Engine
        </h2>
        <p className="text-xs text-[#897267] font-sans-inter mt-1">
          Adjust automated design clearance guidelines, safety fire buffers, and configure developer webhooks.
        </p>
      </div>

      {saveSuccess && (
        <div className="bg-[#16a34a]/10 p-5 rounded-xl border border-[#16a34a]/30 text-[#16a34a] flex items-center gap-3 animate-slide-up font-sans-inter text-xs">
          <span className="material-symbols-outlined text-xl">check_circle</span>
          <div>
            <strong>Configuration Saved Successfully!</strong> All geometric clearance thresholds and API connection protocols are updated.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Form Controls */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden">
          <div className="px-6 py-4 border-b border-[#897267]/10 bg-[#fbf9f1] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#DB7233] text-sm">tune</span>
            <span className="font-display-manrope font-extrabold text-xs text-[#141643] uppercase tracking-wider">Geometric Clearance Rules</span>
          </div>

          <div className="p-6 space-y-6 font-sans-inter text-xs text-gray-700">
            {/* Row 1: Safety margin & ventilation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[#141643] font-bold">Cabinetry Left/Right Safety Margin (Inches)</label>
                <input
                  type="number"
                  step={0.1}
                  value={localSettings.safetyMarginCabinet}
                  onChange={(e) => handleChange('safetyMarginCabinet', Number(e.target.value))}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                />
                <span className="text-[10px] text-gray-400 block mt-1 leading-relaxed">
                  The tolerance boundary allowed beside tall columns (standard range is 1.0" to 2.0" to account for wall deviance).
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#141643] font-bold">Minimum Appliance Ventilation Space (Inches)</label>
                <input
                  type="number"
                  step={0.1}
                  value={localSettings.minVentilationSpace}
                  onChange={(e) => handleChange('minVentilationSpace', Number(e.target.value))}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                />
                <span className="text-[10px] text-gray-400 block mt-1 leading-relaxed">
                  Back spacer gap recommended for heavy-duty refrigerators or gas ranges (minimum 3" is advised).
                </span>
              </div>
            </div>

            {/* Row 2: Heights & Over Range */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#897267]/10">
              <div className="space-y-1.5">
                <label className="block text-[#141643] font-bold">Default Base Countertop Height (Inches)</label>
                <input
                  type="number"
                  step={0.5}
                  value={localSettings.defaultCounterHeight}
                  onChange={(e) => handleChange('defaultCounterHeight', Number(e.target.value))}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                />
                <span className="text-[10px] text-gray-400 block mt-1 leading-relaxed">
                  Aesthetic finished height standard (typical value is 36" including 4.5" toe-kick and 1.5" slab thickness).
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#141643] font-bold">Critical Clearance Over Range (Inches)</label>
                <input
                  type="number"
                  step={0.5}
                  value={localSettings.clearanceOverRange}
                  onChange={(e) => handleChange('clearanceOverRange', Number(e.target.value))}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                />
                <span className="text-[10px] text-gray-400 block mt-1 leading-relaxed">
                  Fire safety buffer requirement between stove top grates and wood cabinet bottom (NKBA standard is 30").
                </span>
              </div>
            </div>

            {/* Toggles */}
            <div className="pt-5 border-t border-[#897267]/10 space-y-3">
              <label className="flex items-center gap-3.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={localSettings.autoValidate}
                  onChange={(e) => handleChange('autoValidate', e.target.checked)}
                  className="w-4.5 h-4.5 rounded border-[#dcc1b4] text-[#DB7233] focus:ring-[#DB7233] cursor-pointer"
                />
                <div>
                  <span className="font-bold text-[#141643] block">Enable Real-Time compliance Warnings</span>
                  <span className="text-[11px] text-gray-400 block mt-0.5">Flag clearance alerts immediately when saving specifications or importing catalogs.</span>
                </div>
              </label>
            </div>

            {/* Integration settings */}
            <div className="pt-6 border-t border-[#897267]/10 space-y-4">
              <span className="text-xs uppercase tracking-wider font-extrabold text-[#141643] font-display-manrope block">SaaS Integration Endpoints</span>
              
              <div className="space-y-1">
                <label className="block font-bold text-[#564339]">MagickTech REST API Gateway URL</label>
                <input
                  type="url"
                  value={localSettings.apiEndpoint}
                  onChange={(e) => handleChange('apiEndpoint', e.target.value)}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-[#564339]">Webhook Events Dispatch Destination</label>
                <input
                  type="url"
                  value={localSettings.webhookUrl}
                  onChange={(e) => handleChange('webhookUrl', e.target.value)}
                  className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#897267]/10">
              <button
                type="submit"
                className="btn-primary px-6 py-3 text-xs font-bold shadow-md cursor-pointer"
                id="settings-save-btn"
              >
                Save Configuration Options
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Secrets Handling Warning */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#141643] p-6 rounded-2xl text-[#f3f1e9] border border-white/10 space-y-4">
            <h4 className="font-display-manrope font-extrabold text-sm text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffb690]">vpn_key</span>
              Secure API Keys Management
            </h4>
            <p className="text-xs text-[#f3f1e9]/80 leading-relaxed font-sans-inter">
              API credentials and credentials are protected by Google AI Studio's secure architecture.
            </p>

            <div className="space-y-1.5 font-sans-inter text-xs">
              <span className="text-gray-400 font-semibold">Gemini LLM Key Configured:</span>
              <div className="flex gap-2">
                <input
                  type="password"
                  disabled
                  value="••••••••••••••••••••••••••••••••••••••••••••"
                  className="bg-white/10 text-white/50 border border-white/15 rounded-xl px-3.5 py-2 flex-1"
                />
                <button
                  type="button"
                  onClick={() => alert('Access AI Studio secrets via the workspace Settings menu.')}
                  className="bg-white/10 hover:bg-white/15 px-3 rounded-xl border border-white/15 font-bold transition-colors cursor-pointer text-xs"
                >
                  Edit Key
                </button>
              </div>
              <span className="text-[10px] text-gray-400 block leading-relaxed mt-1">
                This key executes server-side Gemini clearances and generates custom cabinetry summaries without exposing tokens in client iFrame code.
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
