import React, { useState } from 'react';
import { Project, MappingProfile, MasterSheet } from '../types';

interface UploadViewProps {
  projects: Project[];
  activeProjectId: string;
  mappingProfiles: MappingProfile[];
  onAddMappingProfile: (profile: MappingProfile) => void;
  onImportRows: (category: 'Cabinets' | 'Appliances' | 'Materials' | 'Assemblies', rows: Array<Record<string, any>>) => void;
  onIncrementFileCount: (projectId: string) => void;
}

export const UploadView: React.FC<UploadViewProps> = ({
  projects,
  activeProjectId,
  mappingProfiles,
  onAddMappingProfile,
  onImportRows,
  onIncrementFileCount,
}) => {
  const activeProject = projects.find((p) => p.id === activeProjectId);

  const [category, setCategory] = useState<'Cabinets' | 'Appliances' | 'Materials' | 'Assemblies'>('Cabinets');
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedHeaders, setUploadedHeaders] = useState<string[]>([]);
  const [mappings, setMappings] = useState<Record<string, string>>({});
  const [selectedProfileId, setSelectedProfileId] = useState<string>('');
  const [newProfileName, setNewProfileName] = useState('');
  const [showMappingPanel, setShowMappingPanel] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  // Default system schema fields for each category to let user map
  const systemFields: Record<string, string[]> = {
    Cabinets: ['SKU', 'Type', 'Width (in)', 'Height (in)', 'Depth (in)', 'Finish Category', 'Base Material', 'Dealer Price ($)', 'Retail Price ($)'],
    Appliances: ['Brand', 'Model SKU', 'Category', 'Width (in)', 'Height (in)', 'Depth (in)', 'Electrical Load (V/A)', 'BTU/Gas', 'Dealer Cost ($)', 'MAP Price ($)'],
    Materials: ['Material Name', 'Type', 'Origin', 'Thickness (cm)', 'Slab Size (in)', 'Rating/Grade', 'Dealer Price / Slab ($)', 'Retail Price / Slab ($)'],
    Assemblies: ['Assembly Name', 'Description', 'Unit', 'Standard Labor Rate ($)', 'Material Allowance ($)', 'Total Unit Cost ($)']
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processMockFile(e.dataTransfer.files[0].name, e.dataTransfer.files[0].size);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processMockFile(e.target.files[0].name, e.target.files[0].size);
    }
  };

  const processMockFile = (name: string, size: number) => {
    setFile({ name, size });
    setImportSuccess(false);

    // Simulate extracting headers from the file based on categories
    let headers: string[] = [];
    if (category === 'Cabinets') {
      headers = ['Supplier SKU', 'Module Configuration', 'W_Inches', 'H_Inches', 'D_Inches', 'Texture Finish', 'Core Build Material', 'Wholesale Net Price', 'MSRP Retail List'];
    } else if (category === 'Appliances') {
      headers = ['Manufacturer Name', 'Product Model Number', 'Product Segment Classification', 'Width Inch Fraction', 'Height Inch Fraction', 'Depth Inch Fraction', 'Volts Amps Line', 'Gas Utility Flow BTU', 'Net Price Wholesale', 'MAP Retail Bound'];
    } else if (category === 'Materials') {
      headers = ['Material Name', 'Category Type', 'Country Origin', 'Thickness CM', 'Raw Slab Dimension', 'Surface Grade', 'Cost Wholesale', 'Price MSRP Retail'];
    } else {
      headers = ['Assembly Details', 'Scope Description', 'Labor Metric Unit', 'Base Installer Hour Rate', 'Component Materials Kit Allowance', 'Total Fixed Sum Price'];
    }

    setUploadedHeaders(headers);
    
    // Auto map values initially if a mapping profile is chosen or create default mappings
    const initialMappings: Record<string, string> = {};
    const systemSchema = systemFields[category];
    systemSchema.forEach((field, idx) => {
      if (headers[idx]) {
        initialMappings[field] = headers[idx];
      }
    });
    setMappings(initialMappings);
    setShowMappingPanel(true);
  };

  const handleProfileChange = (profileId: string) => {
    setSelectedProfileId(profileId);
    if (!profileId) return;

    const profile = mappingProfiles.find((p) => p.id === profileId);
    if (profile && profile.sheetCategory === category) {
      setMappings(profile.mappings);
    }
  };

  const handleMappingChange = (systemField: string, uploadedHeader: string) => {
    setMappings((prev) => ({
      ...prev,
      [systemField]: uploadedHeader
    }));
  };

  const handleSaveProfileAndSubmit = () => {
    if (newProfileName) {
      const newProfile: MappingProfile = {
        id: `MP-00${mappingProfiles.length + 1}`,
        name: newProfileName,
        sheetCategory: category,
        mappings,
        dateCreated: new Date().toISOString().split('T')[0]
      };
      onAddMappingProfile(newProfile);
      setNewProfileName('');
    }

    // Generate high-quality mock database rows based on category mapped values!
    let mockImportRows: Array<Record<string, any>> = [];
    if (category === 'Cabinets') {
      mockImportRows = [
        { SKU: 'CAB-W18-36', Type: 'Wall Cabinet Single Door', 'Width (in)': 18, 'Height (in)': 36, 'Depth (in)': 13, 'Finish Category': 'Standard Wood Veneer', 'Base Material': '¾" Birch Plywood', 'Dealer Price ($)': 290, 'Retail Price ($)': 435 },
        { SKU: 'CAB-B18', Type: 'Base Cabinet 1-Drawer', 'Width (in)': 18, 'Height (in)': 34.5, 'Depth (in)': 24, 'Finish Category': 'Standard Wood Veneer', 'Base Material': '¾" Birch Plywood', 'Dealer Price ($)': 340, 'Retail Price ($)': 510 },
        { SKU: 'CAB-IS-72', Type: 'Island Back Panel 72" Wide', 'Width (in)': 72, 'Height (in)': 34.5, 'Depth (in)': 0.75, 'Finish Category': 'Premium Lacquer', 'Base Material': '¾" MDF Core', 'Dealer Price ($)': 420, 'Retail Price ($)': 630 }
      ];
    } else if (category === 'Appliances') {
      mockImportRows = [
        { Brand: 'Gaggenau', 'Model SKU': 'DF260161', Category: 'Dishwasher 200 Series', 'Width (in)': 24, 'Height (in)': 32.5, 'Depth (in)': 22.5, 'Electrical Load (V/A)': '115V / 12A', 'BTU/Gas': '-', 'Dealer Cost ($)': 1450, 'MAP Price ($)': 1950 },
        { Brand: 'Wolf', 'Model SKU': 'MD24TE/S', Category: '24" Transitional Microwave Drawer', 'Width (in)': 23.9, 'Height (in)': 15, 'Depth (in)': 21.8, 'Electrical Load (V/A)': '120V / 15A', 'BTU/Gas': '-', 'Dealer Cost ($)': 1700, 'MAP Price ($)': 2200 }
      ];
    } else if (category === 'Materials') {
      mockImportRows = [
        { 'Material Name': 'Calacatta Luxe Sintered', Type: 'Sintered Stone', Origin: 'Spain', 'Thickness (cm)': 1.2, 'Slab Size (in)': '126" x 59"', 'Rating/Grade': 'Select Grade', 'Dealer Price / Slab ($)': 1900, 'Retail Price / Slab ($)': 3100 }
      ];
    } else {
      mockImportRows = [
        { 'Assembly Name': 'Water Filter Loop Integration', 'Description': 'Plumbing of direct carbon filtration loop to high-end reverse osmosis system.', 'Unit': 'Per Tap', 'Standard Labor Rate ($)': 450, 'Material Allowance ($)': 150, 'Total Unit Cost ($)': 600 }
      ];
    }

    // Call state updates
    onImportRows(category, mockImportRows);
    if (activeProjectId) {
      onIncrementFileCount(activeProjectId);
    }

    setImportSuccess(true);
    setFile(null);
    setShowMappingPanel(false);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="upload-view">
      {/* View Header */}
      <div>
        <h2 className="text-2xl font-extrabold font-display-manrope text-[#141643]">
          Upload Manufacturer Specifications
        </h2>
        <p className="text-xs text-[#897267] font-sans-inter mt-1">
          Import cabinet SKUs, appliance clearance sheets, material slab pricelists, or assemblies catalog files.
        </p>
      </div>

      {activeProject && (
        <div className="bg-[#f0eee6] p-4 rounded-xl border border-[#897267]/15 flex items-center justify-between text-xs font-sans-inter">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#DB7233] text-lg">info</span>
            <span>Files uploaded will be mapped and associated with active workspace context: <strong>{activeProject.name}</strong></span>
          </div>
          <span className="status-badge text-[10px] bg-white text-[#141643] border border-[#dcc1b4]">{activeProject.id}</span>
        </div>
      )}

      {importSuccess && (
        <div className="bg-[#16a34a]/10 p-5 rounded-xl border border-[#16a34a]/30 text-[#16a34a] flex items-center gap-3 animate-slide-up font-sans-inter text-xs">
          <span className="material-symbols-outlined text-xl">check_circle</span>
          <div>
            <strong>Specification Loaded Successfully!</strong> The custom file rows were matched using schema guidelines and committed into the active <strong>Master Part Catalogs</strong>.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5 Columns: Upload Dropzone Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#897267]/15 elevation-1 space-y-6">
            <div className="space-y-2 font-sans-inter text-xs">
              <label className="block text-[#141643] font-bold">1. Select Catalog Category</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'Cabinets', label: 'Cabinets Specs', icon: 'view_cozy' },
                  { value: 'Appliances', label: 'Appliances Specs', icon: 'kitchen' },
                  { value: 'Materials', label: 'Materials Slab Matrix', icon: 'countertops' },
                  { value: 'Assemblies', label: 'Labor & Assemblies', icon: 'construction' },
                ].map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => { setCategory(cat.value as any); setShowMappingPanel(false); }}
                    className={`p-3.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                      category === cat.value
                        ? 'border-[#DB7233] bg-[#fbf9f1] text-[#DB7233] font-bold shadow-sm'
                        : 'border-[#897267]/15 hover:border-[#897267]/35 text-[#564339]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                    <span className="text-[11px] uppercase tracking-wide">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dropzone */}
            <div className="space-y-2 font-sans-inter text-xs">
              <label className="block text-[#141643] font-bold">2. Upload Manufacturer File</label>
              
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleFileDrop}
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer relative ${
                  isDragOver
                    ? 'border-[#DB7233] bg-[#fbf9f1]'
                    : 'border-[#897267]/25 hover:border-[#897267]/60 bg-[#fffdfa]'
                }`}
              >
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls,.txt"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  id="csv-file-uploader"
                />
                
                <div className="space-y-3 pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-[#f0eee6] flex items-center justify-center mx-auto text-[#897267]">
                    <span className="material-symbols-outlined text-2xl">cloud_upload</span>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-[#141643] block">Drag and drop file here</span>
                    <span className="text-[#897267] text-[11px] block mt-1">or click to browse local folders</span>
                  </div>
                  <div className="text-[10px] text-[#897267]/70 font-mono">
                    Supported extensions: CSV, XLSX, XLS, TXT (Max 50MB)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Field Mapping Panel */}
        <div className="lg:col-span-7">
          {showMappingPanel && file ? (
            <div className="bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden" id="mapping-panel-card">
              {/* Header */}
              <div className="px-6 py-4 border-b border-[#897267]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#fbf9f1]">
                <div>
                  <h3 className="font-display-manrope font-extrabold text-sm text-[#141643]">
                    Configure Column Mapping: {file.name}
                  </h3>
                  <span className="text-[10px] font-mono text-gray-400 mt-1">{(file.size / 1024).toFixed(1)} KB • category: {category}</span>
                </div>

                {/* Profile selection */}
                <div className="flex items-center gap-2 text-xs font-sans-inter">
                  <span className="text-[#897267] font-semibold">Load Profile:</span>
                  <select
                    value={selectedProfileId}
                    onChange={(e) => handleProfileChange(e.target.value)}
                    className="bg-white border border-[#dcc1b4] text-[#141643] text-[11px] rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer"
                  >
                    <option value="">-- select template --</option>
                    {mappingProfiles
                      .filter((p) => p.sheetCategory === category)
                      .map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                  </select>
                </div>
              </div>

              {/* Mapper Table */}
              <div className="p-6 space-y-6 font-sans-inter text-xs">
                <p className="text-[11px] text-[#897267] leading-relaxed">
                  Below, map the horizontal column headers detected inside your manufacturer specification spreadsheet to the matching system schema constraints. Mismatched structures will trigger automated clearance warnings.
                </p>

                {/* Column Table Mapping */}
                <div className="border border-[#897267]/10 rounded-xl overflow-hidden">
                  <div className="grid grid-cols-2 bg-[#f0eee6] px-4 py-3 font-bold text-[#141643] border-b border-[#897267]/10">
                    <div>System Schema Field</div>
                    <div>Detected Manufacturer Header</div>
                  </div>

                  <div className="divide-y divide-[#897267]/10 max-h-[300px] overflow-y-auto custom-scrollbar">
                    {systemFields[category].map((systemField) => (
                      <div key={systemField} className="grid grid-cols-2 px-4 py-3 items-center">
                        <div className="font-bold text-[#564339] flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#DB7233]"></span>
                          {systemField}
                        </div>
                        <div>
                          <select
                            value={mappings[systemField] || ''}
                            onChange={(e) => handleMappingChange(systemField, e.target.value)}
                            className="w-full bg-[#fbf9f1] border border-[#dcc1b4] text-xs rounded-lg px-2 py-1.5 focus:outline-none cursor-pointer"
                          >
                            <option value="">-- Ignore Column --</option>
                            {uploadedHeaders.map((header) => (
                              <option key={header} value={header}>{header}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Save mapping profile */}
                <div className="bg-[#fcfbf9] p-4 rounded-xl border border-dashed border-[#897267]/25 space-y-3">
                  <div className="flex items-center gap-1.5 text-[#141643] font-bold">
                    <span className="material-symbols-outlined text-sm">bookmark</span>
                    <span>Save Column Configuration Profile (Optional)</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter profile name (e.g. SubZero Spec Catalog 2026 Map)"
                    value={newProfileName}
                    onChange={(e) => setNewProfileName(e.target.value)}
                    className="w-full bg-white border border-[#dcc1b4] rounded-xl px-3.5 py-2 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-[#897267]/10">
                  <button
                    onClick={() => setShowMappingPanel(false)}
                    className="btn-secondary px-5 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    Discard File
                  </button>
                  <button
                    onClick={handleSaveProfileAndSubmit}
                    className="btn-primary px-5 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    Submit Catalog Import
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#fcfbf9] border border-dashed border-[#897267]/25 rounded-2xl p-12 text-center text-[#897267]">
              <div className="w-14 h-14 rounded-full bg-[#f0eee6] flex items-center justify-center mx-auto mb-4 text-gray-400">
                <span className="material-symbols-outlined text-3xl">map</span>
              </div>
              <h4 className="text-sm font-extrabold font-display-manrope text-[#141643]">Column Specification Mapper</h4>
              <p className="text-xs max-w-sm mx-auto mt-2 leading-relaxed">
                Choose a product sheet on the left side, drag/upload the file, and our architectural column schema mapper will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
