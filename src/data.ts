import { Project, MasterSheet, GeneratedReport, MappingProfile, SettingsConfig } from './types';

export const initialProjects: Project[] = [
  {
    id: 'PRJ-2026-001',
    name: 'Pacific Heights Penthouse',
    description: 'Modern luxury kitchen remodel with custom white oak slab cabinetry and integrated panel-ready appliances.',
    clientName: 'Alexander & Evelyn Vance',
    status: 'Completed',
    dateCreated: '2026-05-12',
    dateUpdated: '2026-07-01',
    notes: 'Clients prefer high contrast, zero-clearance integration. Double wall oven is requested. Island should seat 4 people comfortably.',
    dimensions: {
      length: 216, // 18 ft
      width: 144,  // 12 ft
      height: 108, // 9 ft
      layoutType: 'Island'
    },
    budget: 145000,
    applianceStyle: 'Integrated Panel Ready',
    materialSelection: {
      cabinetFinish: 'Rift-Cut White Oak & Matte Graphite',
      countertop: 'Calacatta Gold Quartzite (2cm Mitered)',
      backsplash: 'Matching Quartzite Full Height',
      hardware: 'Brushed Bronze Minimal Pulls'
    },
    filesCount: 4,
    reportsCount: 3
  },
  {
    id: 'PRJ-2026-002',
    name: 'Beverly Hills Estate Kitchen',
    description: 'Ultra-high-end classic-contemporary culinary studio featuring professional grade stainless steel statement appliances.',
    clientName: 'Marcus Stone',
    status: 'Validated',
    dateCreated: '2026-06-02',
    dateUpdated: '2026-07-05',
    notes: 'Commercial 48" range requested. Dual dishwashers required. Butler pantry is a separate scope but specs must align.',
    dimensions: {
      length: 288, // 24 ft
      width: 192,  // 16 ft
      height: 120, // 10 ft
      layoutType: 'U-Shape'
    },
    budget: 280000,
    applianceStyle: 'Professional Stainless',
    materialSelection: {
      cabinetFinish: 'Navy Lacquer & Reeded Walnut',
      countertop: 'Taj Mahal Quartzite (3cm Polished)',
      backsplash: 'Handcrafted Zellige White Tiles',
      hardware: 'Satin Brass Custom Knobs'
    },
    filesCount: 6,
    reportsCount: 1
  },
  {
    id: 'PRJ-2026-003',
    name: 'Sausalito Modern Loft',
    description: 'Compact waterfront kitchen maximizing space efficiency with industrial steel accents and raw materials.',
    clientName: 'Dr. Clara Sterling',
    status: 'Processing',
    dateCreated: '2026-06-20',
    dateUpdated: '2026-07-06',
    notes: 'Plumbing stack is fixed in the north-east corner. Keep appliances on that wall. Steel and concrete textures preferred.',
    dimensions: {
      length: 168, // 14 ft
      width: 120,  // 10 ft
      height: 96,  // 8 ft
      layoutType: 'L-Shape'
    },
    budget: 85000,
    applianceStyle: 'Minimalist',
    materialSelection: {
      cabinetFinish: 'Matte Charcoal Fenix & Raw Steel',
      countertop: 'Stainless Steel & Cast Concrete',
      backsplash: 'Acid-Etched Dark Mirror',
      hardware: 'Integrated J-Pull Channels'
    },
    filesCount: 3,
    reportsCount: 2
  },
  {
    id: 'PRJ-2026-004',
    name: 'Sonoma Vineyard Retreat',
    description: 'Warm organic farmhouse style with open shelving, farmhouse sink, and a large central gathering island.',
    clientName: 'The Miller Family',
    status: 'Uploaded',
    dateCreated: '2026-07-02',
    dateUpdated: '2026-07-02',
    notes: 'Reuse existing French Lacanche range (dimensions uploaded in specs sheet). Exposed cedar ceiling beams.',
    dimensions: {
      length: 240, // 20 ft
      width: 180,  // 15 ft
      height: 144, // 12 ft
      layoutType: 'Island'
    },
    budget: 160000,
    applianceStyle: 'Retro',
    materialSelection: {
      cabinetFinish: 'Sage Green Shaker & Reclaimed Pine',
      countertop: 'Honed Belgian Bluestone',
      backsplash: 'White Subway Tile (Beveled)',
      hardware: 'Aged Iron Cup Pulls'
    },
    filesCount: 2,
    reportsCount: 0
  },
  {
    id: 'PRJ-2026-005',
    name: 'Manhattan Micro-Apt',
    description: 'Highly integrated studio apartment kitchen with hideaway pocket doors and multi-functional surfaces.',
    clientName: 'Julian Cho',
    status: 'Failed',
    dateCreated: '2026-06-15',
    dateUpdated: '2026-06-18',
    notes: 'EXTREME SPACE CONSTRAINT. Standard depth appliances will block the living path. Require 24" shallow depths.',
    dimensions: {
      length: 108, // 9 ft
      width: 72,   // 6 ft
      height: 96,  // 8 ft
      layoutType: 'One-Wall'
    },
    budget: 45000,
    applianceStyle: 'Minimalist',
    materialSelection: {
      cabinetFinish: 'High-Gloss White Acrylic',
      countertop: 'White Caesarstone Quartz',
      backsplash: 'Tempered Back-Painted White Glass',
      hardware: 'Touch Latches (No Pulls)'
    },
    filesCount: 2,
    reportsCount: 1
  }
];

export const initialMasterSheets: MasterSheet[] = [
  {
    id: 'MS-CAB-001',
    name: 'Premium Cabinets Spec Sheet',
    category: 'Cabinets',
    description: 'Master list of premium wood veneer and lacquer cabinetry sizes, SKUs, and baseline costs.',
    columns: ['SKU', 'Type', 'Width (in)', 'Height (in)', 'Depth (in)', 'Finish Category', 'Base Material', 'Dealer Price ($)', 'Retail Price ($)'],
    rows: [
      { SKU: 'CAB-B24', Type: 'Base Cabinet 2-Drawer', 'Width (in)': 24, 'Height (in)': 34.5, 'Depth (in)': 24, 'Finish Category': 'Standard Wood Veneer', 'Base Material': '¾" Birch Plywood', 'Dealer Price ($)': 480, 'Retail Price ($)': 720 },
      { SKU: 'CAB-B36', Type: 'Base Cabinet 3-Drawer', 'Width (in)': 36, 'Height (in)': 34.5, 'Depth (in)': 24, 'Finish Category': 'Standard Wood Veneer', 'Base Material': '¾" Birch Plywood', 'Dealer Price ($)': 620, 'Retail Price ($)': 930 },
      { SKU: 'CAB-W30-36', Type: 'Wall Cabinet Double Door', 'Width (in)': 30, 'Height (in)': 36, 'Depth (in)': 13, 'Finish Category': 'Standard Wood Veneer', 'Base Material': '¾" MDF Core', 'Dealer Price ($)': 350, 'Retail Price ($)': 525 },
      { SKU: 'CAB-W36-42', Type: 'Wall Cabinet Double Door', 'Width (in)': 36, 'Height (in)': 42, 'Depth (in)': 13, 'Finish Category': 'Standard Wood Veneer', 'Base Material': '¾" MDF Core', 'Dealer Price ($)': 420, 'Retail Price ($)': 630 },
      { SKU: 'CAB-P24-84', Type: 'Pantry Tall Cabinet', 'Width (in)': 24, 'Height (in)': 84, 'Depth (in)': 24, 'Finish Category': 'Premium Lacquer', 'Base Material': '¾" Birch Plywood', 'Dealer Price ($)': 950, 'Retail Price ($)': 1425 },
      { SKU: 'CAB-P30-96', Type: 'Pantry Tall Cabinet', 'Width (in)': 30, 'Height (in)': 96, 'Depth (in)': 24, 'Finish Category': 'Premium Lacquer', 'Base Material': '¾" Birch Plywood', 'Dealer Price ($)': 1200, 'Retail Price ($)': 1800 },
      { SKU: 'CAB-IS-48', Type: 'Island Back Panel Panel', 'Width (in)': 48, 'Height (in)': 34.5, 'Depth (in)': 0.75, 'Finish Category': 'Premium Lacquer', 'Base Material': '¾" MDF Core', 'Dealer Price ($)': 280, 'Retail Price ($)': 420 },
      { SKU: 'CAB-C36-CNR', Type: 'Corner Lazy Susan Base', 'Width (in)': 36, 'Height (in)': 34.5, 'Depth (in)': 36, 'Finish Category': 'Standard Wood Veneer', 'Base Material': '¾" Birch Plywood', 'Dealer Price ($)': 580, 'Retail Price ($)': 870 }
    ],
    dateUpdated: '2026-07-04'
  },
  {
    id: 'MS-APP-001',
    name: 'High-End Appliances Spec Database',
    category: 'Appliances',
    description: 'Sub-Zero, Wolf, Cove, and Gaggenau dimensional clearances, electrical requirements, and price lists.',
    columns: ['Brand', 'Model SKU', 'Category', 'Width (in)', 'Height (in)', 'Depth (in)', 'Electrical Load (V/A)', 'BTU/Gas', 'Dealer Cost ($)', 'MAP Price ($)'],
    rows: [
      { Brand: 'Sub-Zero', 'Model SKU': 'DEC3650RID', Category: 'Refrigerator Column (Panel Ready)', 'Width (in)': 36, 'Height (in)': 84, 'Depth (in)': 24, 'Electrical Load (V/A)': '115V / 15A', 'BTU/Gas': '-', 'Dealer Cost ($)': 8400, 'MAP Price ($)': 10800 },
      { Brand: 'Wolf', 'Model SKU': 'GR486G', Category: '48" Pro Gas Range (6 Burners/Griddle)', 'Width (in)': 47.8, 'Height (in)': 37, 'Depth (in)': 28.3, 'Electrical Load (V/A)': '120V / 15A', 'BTU/Gas': 'Gas / 95,000 BTU', 'Dealer Cost ($)': 11200, 'MAP Price ($)': 14500 },
      { Brand: 'Wolf', 'Model SKU': 'DO30TM/S/TH', Category: '30" M Series Double Wall Oven', 'Width (in)': 29.8, 'Height (in)': 50.8, 'Depth (in)': 23, 'Electrical Load (V/A)': '240V / 50A', 'BTU/Gas': '-', 'Dealer Cost ($)': 6800, 'MAP Price ($)': 8900 },
      { Brand: 'Cove', 'Model SKU': 'DW2450', Category: '24" Premium Dishwasher (Panel Ready)', 'Width (in)': 23.6, 'Height (in)': 34.5, 'Depth (in)': 24, 'Electrical Load (V/A)': '115V / 15A', 'BTU/Gas': '-', 'Dealer Cost ($)': 1850, 'MAP Price ($)': 2450 },
      { Brand: 'Wolf', 'Model SKU': 'CI365TF/S', Category: '36" Professional Induction Cooktop', 'Width (in)': 36, 'Height (in)': 2, 'Depth (in)': 21, 'Electrical Load (V/A)': '240V / 50A', 'BTU/Gas': '-', 'Dealer Cost ($)': 2900, 'MAP Price ($)': 3850 },
      { Brand: 'Gaggenau', 'Model SKU': 'BS470612', Category: 'Combi-Steam Oven 400 Series', 'Width (in)': 24, 'Height (in)': 18, 'Depth (in)': 21.3, 'Electrical Load (V/A)': '240V / 20A', 'BTU/Gas': '-', 'Dealer Cost ($)': 5200, 'MAP Price ($)': 6950 }
    ],
    dateUpdated: '2026-06-28'
  },
  {
    id: 'MS-MAT-001',
    name: 'Materials and Surfaces Slab Price Matrix',
    category: 'Materials',
    description: 'Slab materials pricing matrix including premium marble, quartzite, quartz, and sintered stone.',
    columns: ['Material Name', 'Type', 'Origin', 'Thickness (cm)', 'Slab Size (in)', 'Rating/Grade', 'Dealer Price / Slab ($)', 'Retail Price / Slab ($)'],
    rows: [
      { 'Material Name': 'Calacatta Gold Quartzite', Type: 'Quartzite', Origin: 'Brazil', 'Thickness (cm)': 2, 'Slab Size (in)': '128" x 74"', 'Rating/Grade': 'Exotic A', 'Dealer Price / Slab ($)': 3800, 'Retail Price / Slab ($)': 5800 },
      { 'Material Name': 'Taj Mahal', Type: 'Quartzite', Origin: 'Brazil', 'Thickness (cm)': 3, 'Slab Size (in)': '132" x 78"', 'Rating/Grade': 'Select Premium', 'Dealer Price / Slab ($)': 4200, 'Retail Price / Slab ($)': 6400 },
      { 'Material Name': 'Carrara White C', Type: 'Marble', Origin: 'Italy', 'Thickness (cm)': 2, 'Slab Size (in)': '120" x 65"', 'Rating/Grade': 'Standard High', 'Dealer Price / Slab ($)': 1800, 'Retail Price / Slab ($)': 2700 },
      { 'Material Name': 'Belgian Bluestone Honed', Type: 'Limestone', Origin: 'Belgium', 'Thickness (cm)': 3, 'Slab Size (in)': '110" x 60"', 'Rating/Grade': 'Architectural Spec', 'Dealer Price / Slab ($)': 2900, 'Retail Price / Slab ($)': 4100 },
      { 'Material Name': 'Calacatta Nuvo', Type: 'Engineered Quartz', Origin: 'USA', 'Thickness (cm)': 2, 'Slab Size (in)': '120" x 56"', 'Rating/Grade': 'Premium Caesarstone', 'Dealer Price / Slab ($)': 1200, 'Retail Price / Slab ($)': 1950 },
      { 'Material Name': 'Dekton Laurent', Type: 'Sintered Ultra-Compact', Origin: 'Spain', 'Thickness (cm)': 2, 'Slab Size (in)': '126" x 56"', 'Rating/Grade': 'Group 4', 'Dealer Price / Slab ($)': 2500, 'Retail Price / Slab ($)': 3800 }
    ],
    dateUpdated: '2026-07-01'
  },
  {
    id: 'MS-ASM-001',
    name: 'Standard Architectural Assembly Packages',
    category: 'Assemblies',
    description: 'Fixed and linear-foot based pricing formulas for labor, custom details, and plumbing.',
    columns: ['Assembly Name', 'Description', 'Unit', 'Standard Labor Rate ($)', 'Material Allowance ($)', 'Total Unit Cost ($)'],
    rows: [
      { 'Assembly Name': 'Water Hookup & Sink Installation', 'Description': 'Includes dual-basin plumbing, hot/cold supply valve lines, garbage disposal setup, faucet trim kit mounting.', 'Unit': 'Per Sink Unit', 'Standard Labor Rate ($)': 650, 'Material Allowance ($)': 250, 'Total Unit Cost ($)': 900 },
      { 'Assembly Name': 'Custom Mitered Countertop Edge Detail', 'Description': 'Seamless 45-degree mitered build-up edge (2" to 3") for clean waterfall details.', 'Unit': 'Linear Foot', 'Standard Labor Rate ($)': 85, 'Material Allowance ($)': 40, 'Total Unit Cost ($)': 125 },
      { 'Assembly Name': 'Integrated LED Undercabinet Lighting Channel', 'Description': 'Recessed aluminum tracks with warm-dim premium diffuser strips, high-power driver housing, custom driver trim.', 'Unit': 'Linear Foot', 'Standard Labor Rate ($)': 45, 'Material Allowance ($)': 30, 'Total Unit Cost ($)': 75 },
      { 'Assembly Name': 'Full-Height Stone Slab Backsplash Fitment', 'Description': 'Heavy-duty wall anchor strapping, adhesive structural application, exact socket cutouts (waterjet).', 'Unit': 'Square Foot', 'Standard Labor Rate ($)': 60, 'Material Allowance ($)': 20, 'Total Unit Cost ($)': 80 },
      { 'Assembly Name': 'Heavy Appliance Custom Panel Integration', 'Description': 'Alignment and dual-bracket structural hardware mounting for custom paneled column refrigerators or dishwashers.', 'Unit': 'Per Appliance', 'Standard Labor Rate ($)': 250, 'Material Allowance ($)': 50, 'Total Unit Cost ($)': 300 }
    ],
    dateUpdated: '2026-06-15'
  }
];

export const initialMappingProfiles: MappingProfile[] = [
  {
    id: 'MP-001',
    name: 'KraftMaid Dealer Order Column Spec',
    sheetCategory: 'Cabinets',
    mappings: {
      'SKU': 'Item SKU Code',
      'Type': 'Cabinet Configuration Type',
      'Width (in)': 'Overall Width Inches',
      'Height (in)': 'Height Dimension',
      'Depth (in)': 'Depth Dimension',
      'Finish Category': 'Finish Specification',
      'Base Material': 'Ply Spec',
      'Dealer Price ($)': 'Cost Active Dealer',
      'Retail Price ($)': 'MSRP Retail List'
    },
    dateCreated: '2026-05-10'
  },
  {
    id: 'MP-002',
    name: 'Sub-Zero Wolf Regional Spec Mapper',
    sheetCategory: 'Appliances',
    mappings: {
      'Brand': 'Manufacturer Name',
      'Model SKU': 'Product Model Number',
      'Category': 'Product Segment Classification',
      'Width (in)': 'Width Inch Fraction',
      'Height (in)': 'Height Inch Fraction',
      'Depth (in)': 'Depth Inch Fraction',
      'Electrical Load (V/A)': 'Volts Amps Line',
      'BTU/Gas': 'Gas Utility Flow BTU',
      'Dealer Cost ($)': 'Net Price Wholesale',
      'MAP Price ($)': 'MAP Retail Bound'
    },
    dateCreated: '2026-06-03'
  }
];

export const initialGeneratedReports: GeneratedReport[] = [
  {
    id: 'REP-2026-001',
    projectId: 'PRJ-2026-001',
    projectName: 'Pacific Heights Penthouse',
    name: 'Pacific Heights Penthouse - Final Automation Specs v3',
    status: 'Completed',
    dateCreated: '2026-07-01',
    progress: 100,
    excelUrl: '#excel-download-001',
    pdfUrl: '#pdf-download-001',
    alerts: [
      { type: 'warning', code: 'W-CLR-102', message: 'Refrigerator Column door swing overlaps adjacent pantry pull-out handle by 1.25". Clearances verified safe with Blum 110° stop hinges.' },
      { type: 'info', code: 'I-POW-204', message: 'Total load computed at 14.8kW. Double oven requires direct 50A breaker line.' },
      { type: 'warning', code: 'W-MAT-301', message: 'Waterfall edge linear allowance exceeds single-slab length. Joint is positioned in low-visibility corner.' }
    ],
    bom: [
      { id: 'BOM-001', itemCode: 'CAB-B24', description: 'Base Cabinet 2-Drawer - Rift-Cut White Oak', qty: 6, unit: 'EA', unitPrice: 720, totalPrice: 4320, category: 'Cabinets' },
      { id: 'BOM-002', itemCode: 'CAB-B36', description: 'Base Cabinet 3-Drawer - Rift-Cut White Oak', qty: 4, unit: 'EA', unitPrice: 930, totalPrice: 3720, category: 'Cabinets' },
      { id: 'BOM-003', itemCode: 'CAB-P30-96', description: 'Pantry Tall Cabinet - Matte Graphite Lacquer', qty: 2, unit: 'EA', unitPrice: 1800, totalPrice: 3600, category: 'Cabinets' },
      { id: 'BOM-004', itemCode: 'SLB-CGQ', description: 'Calacatta Gold Quartzite Premium Slab (2cm)', qty: 3, unit: 'Slab', unitPrice: 5800, totalPrice: 17400, category: 'Countertops' },
      { id: 'BOM-005', itemCode: 'DEC3650RID', description: 'Sub-Zero Refrigerator Column 36" (Panel Ready)', qty: 1, unit: 'EA', unitPrice: 10800, totalPrice: 10800, category: 'Appliances' },
      { id: 'BOM-006', itemCode: 'DO30TM/S/TH', description: 'Wolf M Series Double Wall Oven 30" Stainless', qty: 1, unit: 'EA', unitPrice: 8900, totalPrice: 8900, category: 'Appliances' },
      { id: 'BOM-007', itemCode: 'DW2450', description: 'Cove Premium Dishwasher 24" (Panel Ready)', qty: 2, unit: 'EA', unitPrice: 2450, totalPrice: 4900, category: 'Appliances' },
      { id: 'BOM-008', itemCode: 'CI365TF/S', description: 'Wolf Induction Cooktop 36" Professional', qty: 1, unit: 'EA', unitPrice: 3850, totalPrice: 3850, category: 'Appliances' },
      { id: 'BOM-009', itemCode: 'ASM-SINK-01', description: 'Water Hookup & Sink Installation Assembly', qty: 1, unit: 'Pkg', unitPrice: 900, totalPrice: 900, category: 'Labor & Plumbing' },
      { id: 'BOM-010', itemCode: 'ASM-LED-01', description: 'Integrated LED Undercabinet Light Track Channel', qty: 32, unit: 'LF', unitPrice: 75, totalPrice: 2400, category: 'Hardware' },
      { id: 'BOM-011', itemCode: 'ASM-MITER-01', description: 'Mitered Countertop Edge Detail & Waterfall Fitting', qty: 18, unit: 'LF', unitPrice: 125, totalPrice: 2250, category: 'Labor & Plumbing' }
    ],
    specs: {
      cabinetStyle: 'Rift-Cut White Oak & Matte Graphite',
      counterMaterial: 'Calacatta Gold Quartzite (2cm Mitered)',
      layoutType: 'Island',
      backsplash: 'Matching Quartzite Full Height',
      edgeProfile: '3" Custom Mitered Waterfall',
      clearanceStatus: 'PASS WITH COMPENSATIONS',
      totalPowerLoadKw: 14.8
    }
  },
  {
    id: 'REP-2026-002',
    projectId: 'PRJ-2026-003',
    projectName: 'Sausalito Modern Loft',
    name: 'Sausalito Modern Loft - Kitchen Assembly Spec Sheet v1',
    status: 'Processing',
    dateCreated: '2026-07-06',
    progress: 45,
    excelUrl: '',
    pdfUrl: '',
    alerts: [],
    bom: [],
    specs: {
      cabinetStyle: 'Matte Charcoal Fenix',
      counterMaterial: 'Stainless Steel & Cast Concrete',
      layoutType: 'L-Shape',
      backsplash: 'Acid-Etched Dark Mirror',
      edgeProfile: '1.5" Flat Polished Edge',
      clearanceStatus: 'CALCULATING clearances...',
      totalPowerLoadKw: 0
    }
  },
  {
    id: 'REP-2026-003',
    projectId: 'PRJ-2026-005',
    projectName: 'Manhattan Micro-Apt',
    name: 'Manhattan Micro-Apt - Compact Design Feasibility Report',
    status: 'Failed',
    dateCreated: '2026-06-18',
    progress: 85,
    excelUrl: '',
    pdfUrl: '',
    alerts: [
      { type: 'error', code: 'E-CLR-101', message: 'EXTREME CRITICAL CLEARANCE VIOLATION. Total linear range on the primary cooktop wall does not meet the legal 15" side landing space requirement.' },
      { type: 'error', code: 'E-VENT-501', message: 'Clearance from Range Top burner surface to combustible cabinet bottom (24") is less than local fire safety limit of 30". Requires structural hood realignment.' },
      { type: 'warning', code: 'W-POW-201', message: 'Total power utility exceeds building riser sub-panel limit of 40A. Induction stove must be de-rated.' }
    ],
    bom: [
      { id: 'BOM-201', itemCode: 'CAB-B24', description: 'Base Cabinet 2-Drawer - High Gloss White Acrylic', qty: 2, unit: 'EA', unitPrice: 680, totalPrice: 1360, category: 'Cabinets' },
      { id: 'BOM-202', itemCode: 'CAB-P24-84', description: 'Pantry Tall Cabinet - High Gloss White Acrylic', qty: 1, unit: 'EA', unitPrice: 1150, totalPrice: 1150, category: 'Cabinets' },
      { id: 'BOM-203', itemCode: 'BS470612', description: 'Gaggenau Combi-Steam Oven 400 Series 24" Width', qty: 1, unit: 'EA', unitPrice: 6950, totalPrice: 6950, category: 'Appliances' }
    ],
    specs: {
      cabinetStyle: 'High-Gloss White Acrylic',
      counterMaterial: 'White Caesarstone Quartz',
      layoutType: 'One-Wall',
      backsplash: 'Tempered Back-Painted White Glass',
      edgeProfile: '¾" Flat Polished',
      clearanceStatus: 'CRITICAL CLEARANCE FAIL',
      totalPowerLoadKw: 9.6
    }
  }
];

export const initialSettings: SettingsConfig = {
  geminiKey: '••••••••••••••••••••••••••••••••••••••',
  safetyMarginCabinet: 1.5,
  minVentilationSpace: 3.0,
  defaultCounterHeight: 36.0,
  clearanceOverRange: 30.0,
  apiEndpoint: 'https://api.magicktech-kitchen-design.com/v1',
  webhookUrl: 'https://hooks.interiordesign.com/kitchen-automation-events',
  autoValidate: true
};
