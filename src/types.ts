export interface Project {
  id: string;
  name: string;
  description: string;
  clientName: string;
  status: 'Draft' | 'Uploaded' | 'Validated' | 'Processing' | 'Completed' | 'Failed';
  dateCreated: string;
  dateUpdated: string;
  notes?: string;
  dimensions: {
    length: number; // in inches
    width: number;  // in inches
    height: number; // in inches
    layoutType: 'L-Shape' | 'U-Shape' | 'G-Shape' | 'Galley' | 'One-Wall' | 'Island';
  };
  budget: number;
  applianceStyle: 'Professional Stainless' | 'Integrated Panel Ready' | 'Retro' | 'Black Stainless' | 'Minimalist';
  materialSelection: {
    cabinetFinish: string;
    countertop: string;
    backsplash: string;
    hardware: string;
  };
  filesCount: number;
  reportsCount: number;
}

export interface MasterSheet {
  id: string;
  name: string;
  category: 'Cabinets' | 'Appliances' | 'Materials' | 'Assemblies';
  description: string;
  columns: string[];
  rows: Array<Record<string, any>>;
  dateUpdated: string;
}

export interface GeneratedReport {
  id: string;
  projectId: string;
  projectName: string;
  name: string;
  status: 'Completed' | 'Processing' | 'Failed';
  dateCreated: string;
  progress: number; // 0 to 100
  excelUrl: string;
  pdfUrl: string;
  alerts: Array<{
    type: 'error' | 'warning' | 'info';
    code: string;
    message: string;
  }>;
  bom: Array<{
    id: string;
    itemCode: string;
    description: string;
    qty: number;
    unit: string;
    unitPrice: number;
    totalPrice: number;
    category: 'Cabinets' | 'Countertops' | 'Appliances' | 'Hardware' | 'Labor & Plumbing';
  }>;
  specs: {
    cabinetStyle: string;
    counterMaterial: string;
    layoutType: string;
    backsplash: string;
    edgeProfile: string;
    clearanceStatus: string;
    totalPowerLoadKw: number;
  };
  renderUrl?: string;
}

export interface MappingProfile {
  id: string;
  name: string;
  sheetCategory: 'Cabinets' | 'Appliances' | 'Materials' | 'Assemblies';
  mappings: Record<string, string>; // system field -> uploaded field
  dateCreated: string;
}

export interface SettingsConfig {
  geminiKey: string;
  safetyMarginCabinet: number; // inches
  minVentilationSpace: number; // inches
  defaultCounterHeight: number; // inches
  clearanceOverRange: number; // inches
  apiEndpoint: string;
  webhookUrl: string;
  autoValidate: boolean;
}

export type ActiveScreen = 'dashboard' | 'projects' | 'upload' | 'master-sheets' | 'generate-report' | 'generated-reports' | 'report-preview' | 'settings';
