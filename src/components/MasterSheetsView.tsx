import React, { useState } from 'react';
import { MasterSheet } from '../types';

interface MasterSheetsViewProps {
  sheets: MasterSheet[];
  onUpdateSheetRow: (sheetId: string, rowIndex: number, updatedRow: Record<string, any>) => void;
  onAddSheetRow: (sheetId: string, newRow: Record<string, any>) => void;
  onDeleteSheetRow: (sheetId: string, rowIndex: number) => void;
}

export const MasterSheetsView: React.FC<MasterSheetsViewProps> = ({
  sheets,
  onUpdateSheetRow,
  onAddSheetRow,
  onDeleteSheetRow,
}) => {
  const [activeTab, setActiveTab] = useState<'Cabinets' | 'Appliances' | 'Materials' | 'Assemblies'>('Cabinets');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Edit row states
  const [editingRowIndex, setEditingRowIndex] = useState<number | null>(null);
  const [editingRowData, setEditingRowData] = useState<Record<string, any> | null>(null);

  // Add row states
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [newRowData, setNewRowData] = useState<Record<string, any>>({});

  const currentSheet = sheets.find((s) => s.category === activeTab);

  if (!currentSheet) {
    return <div className="p-12 text-center text-[#897267]">Part Catalog Sheets unavailable.</div>;
  }

  // Filtering Rows
  const filteredRows = currentSheet.rows.map((row, idx) => ({ ...row, originalIndex: idx })).filter((row) => {
    return Object.values(row).some((val) => 
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleEditClick = (row: Record<string, any>, index: number) => {
    setEditingRowIndex(index);
    setEditingRowData({ ...row });
  };

  const handleSaveEdit = () => {
    if (editingRowIndex !== null && editingRowData && currentSheet) {
      // Strip out our temporary "originalIndex" key
      const { originalIndex, ...cleanRow } = editingRowData;
      onUpdateSheetRow(currentSheet.id, editingRowIndex, cleanRow);
      setEditingRowIndex(null);
      setEditingRowData(null);
    }
  };

  const handleAddClick = () => {
    const emptyRow: Record<string, any> = {};
    currentSheet.columns.forEach((col) => {
      emptyRow[col] = '';
    });
    setNewRowData(emptyRow);
    setShowAddDrawer(true);
  };

  const handleSaveAdd = () => {
    if (currentSheet) {
      // Cast numerical types appropriately where possible
      const processedRow = { ...newRowData };
      Object.keys(processedRow).forEach((key) => {
        const val = processedRow[key];
        if (val !== '' && !isNaN(Number(val)) && key.toLowerCase().includes('($)') || key.toLowerCase().includes('(in)') || key.toLowerCase().includes('load')) {
          processedRow[key] = Number(val);
        }
      });
      onAddSheetRow(currentSheet.id, processedRow);
      setShowAddDrawer(false);
      setNewRowData({});
    }
  };

  const handleDeleteRow = (rowIndex: number) => {
    if (currentSheet && window.confirm('Are you sure you want to remove this catalog item?')) {
      onDeleteSheetRow(currentSheet.id, rowIndex);
      if (editingRowIndex === rowIndex) {
        setEditingRowIndex(null);
        setEditingRowData(null);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in" id="master-sheets-view">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold font-display-manrope text-[#141643]">
            Master Specification Databases
          </h2>
          <p className="text-xs text-[#897267] font-sans-inter mt-1">
            Maintain high-resolution catalog matrices, materials pricing schedules, and assembly costs formulas.
          </p>
        </div>
        <button
          onClick={handleAddClick}
          className="btn-primary px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
          id="mastersheets-add-item-btn"
        >
          <span className="material-symbols-outlined text-base">add_box</span>
          Add Catalog Item
        </button>
      </div>

      {/* Tabs list & Search bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#897267]/15 pb-1">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 font-display-manrope">
          {[
            { value: 'Cabinets', label: 'Cabinet Specifications', icon: 'view_cozy' },
            { value: 'Appliances', label: 'Appliance Dimensions', icon: 'kitchen' },
            { value: 'Materials', label: 'Materials Slab Matrix', icon: 'countertops' },
            { value: 'Assemblies', label: 'Assembly Packages', icon: 'construction' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setActiveTab(tab.value as any);
                setSearchQuery('');
                setEditingRowIndex(null);
                setShowAddDrawer(false);
              }}
              className={`px-4 py-3 border-b-2 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === tab.value
                  ? 'border-[#DB7233] text-[#DB7233] font-black bg-[#DB7233]/5 rounded-t-lg'
                  : 'border-transparent text-[#897267] hover:text-[#141643] hover:bg-gray-50'
              }`}
            >
              <span className="material-symbols-outlined text-sm">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Real-time search query box */}
        <div className="relative font-sans-inter">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-base">search</span>
          <input
            type="text"
            placeholder={`Filter ${activeTab.toLowerCase()} rows...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-80 bg-white text-xs pl-9 pr-4 py-2.5 rounded-xl border border-[#dcc1b4] focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
            id="sheet-grid-search-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Grid: Spreadsheet Table (Left 8 columns when edit drawer active, or all 12) */}
        <div className={`${editingRowIndex !== null || showAddDrawer ? 'lg:col-span-8' : 'lg:col-span-12'} bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden transition-all duration-300`}>
          <div className="px-6 py-4 border-b border-[#897267]/10 flex items-center justify-between bg-[#fbf9f1]">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#897267] font-semibold">Active catalog:</span>
              <strong className="text-xs font-display-manrope text-[#141643] uppercase tracking-wider bg-[#f0eee6] px-3 py-1 rounded-lg">
                {currentSheet.name}
              </strong>
            </div>
            <span className="text-[10px] text-[#897267] font-mono">Last Synchronized: {currentSheet.dateUpdated}</span>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse text-xs font-sans-inter">
              <thead>
                <tr className="bg-[#f5f4ec] text-[#141643] font-bold border-b border-[#897267]/15 uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4 w-12">#</th>
                  {currentSheet.columns.map((col) => (
                    <th key={col} className="py-3.5 px-4 font-semibold">{col}</th>
                  ))}
                  <th className="py-3.5 px-4 text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredRows.length > 0 ? (
                  filteredRows.map((row, index) => (
                    <tr
                      key={index}
                      className={`hover:bg-[#fbf9f1]/70 transition-colors cursor-pointer ${
                        editingRowIndex === row.originalIndex ? 'bg-[#fbf9f1] font-medium' : ''
                      }`}
                      onClick={() => handleEditClick(row, row.originalIndex)}
                    >
                      <td className="py-3 px-4 font-mono text-gray-400">{index + 1}</td>
                      {currentSheet.columns.map((col) => {
                        const cellValue = row[col];
                        return (
                          <td key={col} className="py-3 px-4 text-[#141643]">
                            {typeof cellValue === 'number' && (col.includes('($)') || col.includes('Cost'))
                              ? `$${cellValue.toLocaleString()}`
                              : String(cellValue)}
                          </td>
                        );
                      })}
                      <td className="py-3 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleEditClick(row, row.originalIndex)}
                            className="p-1 rounded hover:bg-gray-100 text-[#585a8a] cursor-pointer"
                            title="Edit Record"
                          >
                            <span className="material-symbols-outlined text-base">edit_note</span>
                          </button>
                          <button
                            onClick={() => handleDeleteRow(row.originalIndex)}
                            className="p-1 rounded hover:bg-red-50 text-[#ba1a1a] cursor-pointer"
                            title="Delete Item"
                          >
                            <span className="material-symbols-outlined text-base">delete_forever</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={currentSheet.columns.length + 2}
                      className="py-12 px-4 text-center text-[#897267] font-medium border-b border-dashed border-gray-100"
                    >
                      No catalog item matches your search filter query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 4 Columns: Edit/Add Sidebar Panel */}
        {(editingRowIndex !== null || showAddDrawer) && (
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#DB7233]/40 elevation-2 space-y-5 animate-slide-up" id="part-catalog-drawer-panel">
            <div className="flex items-center justify-between border-b border-[#897267]/15 pb-4">
              <h3 className="font-display-manrope font-extrabold text-sm text-[#141643] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base text-[#DB7233]">
                  {showAddDrawer ? 'add_box' : 'edit_note'}
                </span>
                {showAddDrawer ? 'Add Catalog Matrix' : 'Record Properties'}
              </h3>
              <button
                onClick={() => {
                  setEditingRowIndex(null);
                  setShowAddDrawer(false);
                }}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>

            {/* Fields list */}
            <div className="space-y-4 max-h-[420px] overflow-y-auto custom-scrollbar pr-1 font-sans-inter text-xs">
              {currentSheet.columns.map((col) => {
                const isNum = col.toLowerCase().includes('(in)') || col.toLowerCase().includes('($)') || col.toLowerCase().includes('cost');
                return (
                  <div key={col} className="space-y-1">
                    <label className="block font-bold text-[#564339]">{col}</label>
                    <input
                      type={isNum ? 'number' : 'text'}
                      value={showAddDrawer ? (newRowData[col] ?? '') : (editingRowData?.[col] ?? '')}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (showAddDrawer) {
                          setNewRowData((prev) => ({ ...prev, [col]: val }));
                        } else {
                          setEditingRowData((prev) => prev ? ({ ...prev, [col]: isNum && val !== '' ? Number(val) : val }) : null);
                        }
                      }}
                      className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 pt-4 border-t border-[#897267]/15">
              <button
                onClick={() => {
                  setEditingRowIndex(null);
                  setShowAddDrawer(false);
                }}
                className="flex-1 btn-secondary py-2.5 text-xs font-semibold cursor-pointer"
              >
                Discard
              </button>
              <button
                onClick={showAddDrawer ? handleSaveAdd : handleSaveEdit}
                className="flex-1 btn-primary py-2.5 text-xs font-semibold cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
