import React, { useState } from 'react';
import { Project } from '../types';

interface ProjectsViewProps {
  projects: Project[];
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  onAddProject: (project: Project) => void;
  onUpdateProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  activeProjectId,
  setActiveProjectId,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(activeProjectId);
  
  // Create project form state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newProjName, setNewProjName] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newLength, setNewLength] = useState(240);
  const [newWidth, setNewWidth] = useState(180);
  const [newHeight, setNewHeight] = useState(108);
  const [newLayout, setNewLayout] = useState<'L-Shape' | 'U-Shape' | 'G-Shape' | 'Galley' | 'One-Wall' | 'Island'>('Island');
  const [newBudget, setNewBudget] = useState(150000);
  const [newApplianceStyle, setNewApplianceStyle] = useState<'Professional Stainless' | 'Integrated Panel Ready' | 'Retro' | 'Black Stainless' | 'Minimalist'>('Integrated Panel Ready');
  const [newCabinetFinish, setNewCabinetFinish] = useState('Premium Rift Walnut');
  const [newCountertop, setNewCountertop] = useState('Taj Mahal Quartzite');
  const [newBacksplash, setNewBacksplash] = useState('Full Height Matching Slab');
  const [newHardware, setNewHardware] = useState('Satin Brass Minimal Pulls');
  const [newNotes, setNewNotes] = useState('');

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  // Filtering
  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.clientName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName || !newClient) return;

    const newProject: Project = {
      id: `PRJ-2026-0${projects.length + 1}`,
      name: newProjName,
      description: newDesc || 'No description provided.',
      clientName: newClient,
      status: 'Draft',
      dateCreated: new Date().toISOString().split('T')[0],
      dateUpdated: new Date().toISOString().split('T')[0],
      notes: newNotes,
      dimensions: {
        length: Number(newLength),
        width: Number(newWidth),
        height: Number(newHeight),
        layoutType: newLayout
      },
      budget: Number(newBudget),
      applianceStyle: newApplianceStyle,
      materialSelection: {
        cabinetFinish: newCabinetFinish,
        countertop: newCountertop,
        backsplash: newBacksplash,
        hardware: newHardware
      },
      filesCount: 0,
      reportsCount: 0
    };

    onAddProject(newProject);
    setSelectedProjectId(newProject.id);
    setActiveProjectId(newProject.id);
    
    // Reset form
    setNewProjName('');
    setNewClient('');
    setNewDesc('');
    setNewLength(240);
    setNewWidth(180);
    setNewHeight(108);
    setNewLayout('Island');
    setNewBudget(150000);
    setNewApplianceStyle('Integrated Panel Ready');
    setNewCabinetFinish('Premium Rift Walnut');
    setNewCountertop('Taj Mahal Quartzite');
    setNewBacksplash('Full Height Matching Slab');
    setNewHardware('Satin Brass Minimal Pulls');
    setNewNotes('');
    setShowCreateForm(false);
  };

  const handleSetContext = (id: string) => {
    setActiveProjectId(id);
    setSelectedProjectId(id);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="projects-view">
      {/* Title section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold font-display-manrope text-[#141643]">
            Client Projects Catalog
          </h2>
          <p className="text-xs text-[#897267] font-sans-inter mt-1">
            Browse, parameterize, and set design contexts for specific client envelopes.
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary px-4 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
          id="projects-add-new-btn"
        >
          <span className="material-symbols-outlined text-base">add_circle</span>
          Create New Project
        </button>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 5 Columns: Project List with Search and Filter */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 rounded-xl border border-[#897267]/15 elevation-1 space-y-3">
            {/* Search Input */}
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
              <input
                type="text"
                placeholder="Search projects or clients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#fbf9f1] text-[#141643] text-xs pl-9 pr-4 py-2.5 rounded-xl border border-[#dcc1b4] focus:outline-none focus:ring-1 focus:ring-[#DB7233] font-sans-inter"
                id="project-search-input"
              />
            </div>

            {/* Status Filter Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1 font-sans-inter">
              {['All', 'Draft', 'Uploaded', 'Validated', 'Processing', 'Completed', 'Failed'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer uppercase tracking-wider ${
                    statusFilter === status
                      ? 'bg-[#141643] text-white border-[#141643]'
                      : 'bg-white text-[#897267] border-[#897267]/25 hover:bg-[#fbf9f1]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Project Cards Stack */}
          <div className="space-y-3.5 max-h-[500px] overflow-y-auto custom-scrollbar pr-1" id="project-cards-stack">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((proj) => {
                const isSelected = selectedProjectId === proj.id;
                const isActiveContext = activeProjectId === proj.id;
                return (
                  <div
                    key={proj.id}
                    onClick={() => setSelectedProjectId(proj.id)}
                    className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left relative ${
                      isSelected
                        ? 'bg-[#fbf9f1] border-[#DB7233] shadow-md shadow-[#DB7233]/5 ring-1 ring-[#DB7233]'
                        : 'bg-white border-[#897267]/15 hover:border-[#897267]/40 shadow-sm'
                    }`}
                  >
                    {isActiveContext && (
                      <span className="absolute top-3.5 right-3.5 flex items-center gap-1 bg-[#16a34a]/10 text-[#16a34a] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></span>
                        Active Context
                      </span>
                    )}

                    <div className="space-y-2">
                      <div className="text-[10px] font-mono font-semibold text-[#897267] uppercase tracking-wider">
                        {proj.id}
                      </div>
                      <h4 className="font-display-manrope font-bold text-sm text-[#141643] leading-tight pr-24">
                        {proj.name}
                      </h4>
                      <p className="text-xs text-[#564339] font-sans-inter">
                        Client: <span className="font-medium text-[#141643]">{proj.clientName}</span>
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-[#897267]/10 mt-2 text-[11px] text-[#897267]">
                        <span>{proj.dimensions.layoutType} Shape Layout</span>
                        <span className={`status-badge text-[9px] px-2 py-0.5 status-${proj.status.toLowerCase()}`}>
                          {proj.status}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-white p-12 rounded-xl border border-dashed border-[#897267]/20 text-center text-[#897267] text-xs font-sans-inter">
                No client projects match the selected filter query.
              </div>
            )}
          </div>
        </div>

        {/* Right 7 Columns: Detailed Inspector or Create Form Drawer */}
        <div className="lg:col-span-7">
          {showCreateForm ? (
            /* Create Project Form Card */
            <div className="bg-white rounded-2xl border border-[#897267]/15 elevation-2 overflow-hidden" id="project-create-form-container">
              <div className="px-6 py-4 border-b border-[#897267]/10 flex items-center justify-between bg-[#fbf9f1]">
                <h3 className="font-display-manrope font-extrabold text-sm text-[#141643] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-[#DB7233]">add_circle</span>
                  Create Architectural Scope
                </h3>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="p-6 space-y-5 font-sans-inter text-xs">
                {/* Rows of input */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[#564339] font-semibold">Project / Site Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pacific Heights Penthouse"
                      value={newProjName}
                      onChange={(e) => setNewProjName(e.target.value)}
                      className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[#564339] font-semibold">Client Name(s) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vance Family"
                      value={newClient}
                      onChange={(e) => setNewClient(e.target.value)}
                      className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">Scope / Site Description</label>
                  <textarea
                    placeholder="Provide a brief design brief or architectural context..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    rows={2}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#DB7233] resize-none"
                  />
                </div>

                {/* Dimensions */}
                <div className="border-t border-[#897267]/15 pt-4">
                  <span className="text-[#141643] font-display-manrope font-bold text-xs uppercase tracking-wider block mb-3">Room Envelope (Inches)</span>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[#564339] font-semibold">Length (X-axis)</label>
                      <input
                        type="number"
                        min={60}
                        value={newLength}
                        onChange={(e) => setNewLength(Number(e.target.value))}
                        className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[#564339] font-semibold">Width (Y-axis)</label>
                      <input
                        type="number"
                        min={60}
                        value={newWidth}
                        onChange={(e) => setNewWidth(Number(e.target.value))}
                        className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[#564339] font-semibold">Height (Z-axis)</label>
                      <input
                        type="number"
                        min={80}
                        value={newHeight}
                        onChange={(e) => setNewHeight(Number(e.target.value))}
                        className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Layout and budget */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[#564339] font-semibold">Layout Geometry</label>
                    <select
                      value={newLayout}
                      onChange={(e) => setNewLayout(e.target.value as any)}
                      className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none cursor-pointer"
                    >
                      {['L-Shape', 'U-Shape', 'G-Shape', 'Galley', 'One-Wall', 'Island'].map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[#564339] font-semibold">Appliance Style Vibe</label>
                    <select
                      value={newApplianceStyle}
                      onChange={(e) => setNewApplianceStyle(e.target.value as any)}
                      className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none cursor-pointer"
                    >
                      {['Professional Stainless', 'Integrated Panel Ready', 'Retro', 'Black Stainless', 'Minimalist'].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[#564339] font-semibold">Financial Cap ($)</label>
                    <input
                      type="number"
                      step={5000}
                      value={newBudget}
                      onChange={(e) => setNewBudget(Number(e.target.value))}
                      className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Materials specs */}
                <div className="border-t border-[#897267]/15 pt-4 space-y-3">
                  <span className="text-[#141643] font-display-manrope font-bold text-xs uppercase tracking-wider block mb-1">Standard Material Allocations</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[#564339] font-semibold">Cabinetry Finishes</label>
                      <input
                        type="text"
                        value={newCabinetFinish}
                        onChange={(e) => setNewCabinetFinish(e.target.value)}
                        className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[#564339] font-semibold">Primary Slab Stone</label>
                      <input
                        type="text"
                        value={newCountertop}
                        onChange={(e) => setNewCountertop(e.target.value)}
                        className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[#564339] font-semibold">General Designer & Builder Notes</label>
                  <textarea
                    placeholder="Enter electrical pathways, HVAC vent requirements, wall structures..."
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    rows={2}
                    className="w-full bg-[#fbf9f1] border border-[#dcc1b4] rounded-xl px-3.5 py-2.5 focus:outline-none resize-none"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-3 border-t border-[#897267]/10">
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="btn-secondary px-5 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary px-5 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    Save Project Context
                  </button>
                </div>
              </form>
            </div>
          ) : selectedProject ? (
            /* Selected Project Inspector Detail View */
            <div className="bg-white rounded-2xl border border-[#897267]/15 elevation-1 overflow-hidden" id="project-detail-inspector">
              <div className="px-6 py-5 border-b border-[#897267]/10 flex items-center justify-between bg-[#fbf9f1]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#DB7233]">folder_open</span>
                  <h3 className="font-display-manrope font-extrabold text-sm text-[#141643]">
                    Selected Project Inspector
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleSetContext(selectedProject.id)}
                    disabled={activeProjectId === selectedProject.id}
                    className={`text-xs px-3.5 py-2 rounded-xl font-bold cursor-pointer transition-all ${
                      activeProjectId === selectedProject.id
                        ? 'bg-[#16a34a]/10 text-[#16a34a] border border-transparent'
                        : 'bg-[#141643] text-white hover:bg-[#141643]/90'
                    }`}
                  >
                    {activeProjectId === selectedProject.id ? 'Workspace Active' : 'Set Active Context'}
                  </button>

                  <button
                    onClick={() => onDeleteProject(selectedProject.id)}
                    className="p-2 text-[#ba1a1a] hover:bg-red-50 rounded-xl transition-colors cursor-pointer border border-[#ba1a1a]/15"
                    title="Delete Project"
                  >
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#897267] uppercase tracking-wider">{selectedProject.id}</span>
                    <h3 className="text-xl font-extrabold font-display-manrope text-[#141643] mt-0.5">{selectedProject.name}</h3>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className={`status-badge text-xs status-${selectedProject.status.toLowerCase()}`}>
                      {selectedProject.status}
                    </span>
                    <span className="text-[10px] font-mono text-[#897267] mt-1">Created: {selectedProject.dateCreated}</span>
                  </div>
                </div>

                {/* Dimensions section */}
                <div className="bg-[#fcfbf9] border border-[#897267]/15 rounded-xl p-5 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#141643] font-display-manrope flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">architecture</span>
                    Envelope Geometry Specifications
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-sans-inter text-xs text-center">
                    <div className="bg-white p-3 rounded-lg border border-[#897267]/10">
                      <div className="text-gray-400 font-semibold uppercase tracking-wider text-[9px] mb-1">Layout Configuration</div>
                      <div className="text-sm font-bold text-[#141643]">{selectedProject.dimensions.layoutType} Shape</div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-[#897267]/10">
                      <div className="text-gray-400 font-semibold uppercase tracking-wider text-[9px] mb-1">Length (X)</div>
                      <div className="text-sm font-bold text-[#141643]">{selectedProject.dimensions.length}" <span className="text-gray-400 font-normal">({(selectedProject.dimensions.length / 12).toFixed(1)} ft)</span></div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-[#897267]/10">
                      <div className="text-gray-400 font-semibold uppercase tracking-wider text-[9px] mb-1">Width (Y)</div>
                      <div className="text-sm font-bold text-[#141643]">{selectedProject.dimensions.width}" <span className="text-gray-400 font-normal">({(selectedProject.dimensions.width / 12).toFixed(1)} ft)</span></div>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-[#897267]/10">
                      <div className="text-gray-400 font-semibold uppercase tracking-wider text-[9px] mb-1">Height (Z)</div>
                      <div className="text-sm font-bold text-[#141643]">{selectedProject.dimensions.height}" <span className="text-gray-400 font-normal">({(selectedProject.dimensions.height / 12).toFixed(1)} ft)</span></div>
                    </div>
                  </div>
                </div>

                {/* Scope specifics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-sans-inter">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#141643] font-display-manrope border-b border-[#897267]/10 pb-2">Client Preferences</h4>
                    <div className="space-y-3">
                      <div>
                        <span className="text-gray-400 font-semibold">Client Name:</span>
                        <div className="text-[#141643] font-bold text-sm mt-0.5">{selectedProject.clientName}</div>
                      </div>
                      <div>
                        <span className="text-gray-400 font-semibold">Appliance Style Profile:</span>
                        <div className="text-[#141643] font-bold text-sm mt-0.5">{selectedProject.applianceStyle}</div>
                      </div>
                      <div>
                        <span className="text-gray-400 font-semibold">Target Budget:</span>
                        <div className="text-[#16a34a] font-bold text-sm mt-0.5">${selectedProject.budget.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#141643] font-display-manrope border-b border-[#897267]/10 pb-2">Veneers & Finishes Matrix</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-400">Cabinetry Style:</span>
                        <span className="text-[#141643] font-bold">{selectedProject.materialSelection.cabinetFinish}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-400">Slab Countertop:</span>
                        <span className="text-[#141643] font-bold">{selectedProject.materialSelection.countertop}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-400">Backsplash Detail:</span>
                        <span className="text-[#141643] font-bold">{selectedProject.materialSelection.backsplash}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-gray-400">Handle Hardware:</span>
                        <span className="text-[#141643] font-bold">{selectedProject.materialSelection.hardware}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Designer Remarks notes */}
                <div className="space-y-2 text-xs font-sans-inter">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#141643] font-display-manrope border-b border-[#897267]/10 pb-2">Architectural Remarks & Guidelines</h4>
                  <p className="text-sm text-[#564339] bg-[#f5f4ec] p-4 rounded-xl border border-[#dcc1b4]/40 leading-relaxed font-sans-inter italic">
                    {selectedProject.notes || 'No custom architect notes are configured. Set notes in the edit profile to guide automation rules.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-[#897267]/10 pt-5">
                  <div className="bg-[#fcfbf9] p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
                    <span className="text-gray-400 font-medium font-sans-inter">Uploaded Files:</span>
                    <span className="font-bold text-[#141643] bg-[#f0eee6] px-2.5 py-1 rounded-lg">{selectedProject.filesCount} Specifications</span>
                  </div>
                  <div className="bg-[#fcfbf9] p-3 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
                    <span className="text-gray-400 font-medium font-sans-inter">Generated Reports:</span>
                    <span className="font-bold text-[#141643] bg-[#f0eee6] px-2.5 py-1 rounded-lg">{selectedProject.reportsCount} Reports</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-dashed border-[#897267]/20 text-center text-[#897267]">
              Please select a project context from the sidebar to inspect detailed architecture briefs.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
