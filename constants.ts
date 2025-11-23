import { Category, Product } from './types';

export const COMPANY_INFO = {
  NAME: "Amiantit Oman Concrete Products",
  SHORT: "AOCP",
  EMAIL: "amian@omzest.com",
  LOCATION: "Rusayl Industrial Area, Muscat, Oman",
  PHONE: "24446600",
  COLORS: {
    PRIMARY: "#8BC53F",
    DARK: "#5c8a2e"
  }
};

export const CATEGORIES: Category[] = [
  { id: 'rcp', name: 'Reinforced Pipes', icon: 'cylinder', desc: 'Class IV & Class 120' },
  { id: 'rcjp', name: 'Jacking Pipes', icon: 'layers', desc: 'Lined & Unlined Systems' },
  { id: 'manholes', name: 'Precast Manholes', icon: 'box', desc: 'Lined & Unlined' },
  { id: 'culverts', name: 'Box Culverts', icon: 'square', desc: 'Drainage Solutions' },
  { id: 'structural', name: 'Beams & Columns', icon: 'beam', desc: 'Structural Elements' },
];

export const PRODUCTS: Product[] = [
  // 1. REINFORCED PIPES
  {
    id: 'rcp-001',
    categoryId: 'rcp',
    name: 'Reinforced Pipe - Class IV',
    code: 'AOCP-RCP-IV',
    description: 'High-strength reinforced concrete pipe designed for standard storm water and sewage applications under heavy traffic loads.',
    features: ['Standard: ASTM C76 Class IV', 'Joints: Spigot & Socket with Rubber Ring', 'Application: Storm Water Drainage'],
    specs: { diameter: '300mm - 3000mm', length: '2.5m / 3.0m', concrete: 'OPC / SRC' },
    masFiles: [
      { name: 'MAS-RCP-ClassIV-Rev01.pdf', date: '2025-01-15', size: '2.4 MB' },
      { name: 'Structural_Calcs_Cl4.pdf', date: '2025-01-10', size: '1.1 MB' }
    ]
  },
  {
    id: 'rcp-002',
    categoryId: 'rcp',
    name: 'Reinforced Pipe - Class 120',
    code: 'AOCP-RCP-120',
    description: 'Heavy-duty concrete pipe manufactured to BS 5911 standards, offering superior load-bearing capacity for deep burial depths.',
    features: ['Standard: BS 5911-1 Class 120', 'Reinforcement: High Yield Steel Cage', 'Curing: Steam Cured'],
    specs: { diameter: '600mm - 2400mm', length: '2.5m', concrete: 'C50/60 Grade' },
    masFiles: [
      { name: 'MAS-RCP-BS5911-Rev03.pdf', date: '2025-02-01', size: '3.1 MB' },
      { name: 'Third_Party_Test_Reports.pdf', date: '2025-01-20', size: '4.5 MB' }
    ]
  },

  // 2. JACKING PIPES
  {
    id: 'rcjp-001',
    categoryId: 'rcjp',
    name: 'RC Jacking Pipe - HDPE Lined',
    code: 'AOCP-RCJP-L',
    description: 'Reinforced Concrete Jacking Pipe with integral HDPE T-Grip liner for corrosion protection in aggressive sewer environments.',
    features: ['Lining: HDPE T-Grip (Yellow/Black)', 'Joint: Steel Collar (S275JR)', 'Protection: 50 Years Warranty'],
    specs: { diameter: '600mm - 3000mm', length: '2.5m', linerThickness: '2.0mm - 5.0mm' },
    masFiles: [
      { name: 'MAS-RCJP-Lined-SHC-Rev2.pdf', date: '2025-09-25', size: '5.2 MB' },
      { name: 'HDPE_Liner_Specs.pdf', date: '2025-07-23', size: '1.8 MB' },
      { name: 'Method_Statement_Unloading.pdf', date: '2025-09-24', size: '2.2 MB' }
    ]
  },
  {
    id: 'rcjp-002',
    categoryId: 'rcjp',
    name: 'RC Jacking Pipe - Unlined',
    code: 'AOCP-RCJP-U',
    description: 'Standard reinforced concrete jacking pipe for non-corrosive applications like storm water micro-tunneling.',
    features: ['Smooth Outer Surface for Lubrication', 'High Axial Load Capacity', 'Precision Joint Tolerance'],
    specs: { diameter: '600mm - 3000mm', concrete: 'C50/60', joint: 'In-wall / Steel Collar' },
    masFiles: [
      { name: 'MAS-RCJP-Unlined-Gen.pdf', date: '2024-11-10', size: '2.8 MB' }
    ]
  },

  // 3. MANHOLES
  {
    id: 'mh-001',
    categoryId: 'manholes',
    name: 'Precast Manhole - Lined',
    code: 'AOCP-MH-L',
    description: 'Modular precast manhole system lined with HDPE or GRP for complete protection against H2S gas attack.',
    features: ['Lining: HDPE / GRP', 'Components: Base, Riser, Cover Slab', 'Watertight: Epoxy Sealed Joints'],
    specs: { internalDia: '1000mm - 3600mm', wallThickness: 'Varies by Depth', access: '600mm / 750mm' },
    masFiles: [
      { name: 'MAS-Manhole-Lined-Rev0.pdf', date: '2025-03-15', size: '3.5 MB' },
      { name: 'Liner_Welding_Procedure.pdf', date: '2025-03-10', size: '1.2 MB' }
    ]
  },
  {
    id: 'mh-002',
    categoryId: 'manholes',
    name: 'Precast Manhole - Unlined',
    code: 'AOCP-MH-U',
    description: 'Standard precast manhole rings and bases for storm water, electrical draw pits, and valve chambers.',
    features: ['Coating: External Bitumen', 'Steps: Encapsulated Plastic Steps', 'Rapid Installation'],
    specs: { internalDia: '1000mm - 3000mm', height: '250mm - 1000mm risers', concrete: 'C40/50' },
    masFiles: [
      { name: 'MAS-Manhole-Unlined-Rev1.pdf', date: '2024-12-05', size: '2.6 MB' }
    ]
  },

  // 4. CULVERTS
  {
    id: 'cul-001',
    categoryId: 'culverts',
    name: 'Precast Box Culvert',
    code: 'AOCP-BOX',
    description: 'Reinforced concrete box culverts for drainage, underpasses, and service tunnels.',
    features: ['Type: U-Shape or Full Box', 'Joints: Mastic / Elastomeric', 'Design Loading: Highway / Airport'],
    specs: { span: '1000mm - 3000mm', rise: '1000mm - 2500mm', length: '1.0m - 2.0m' },
    masFiles: [
      { name: 'MAS-BoxCulvert-Rev04.pdf', date: '2025-05-20', size: '4.1 MB' },
      { name: 'Load_Tables.pdf', date: '2024-01-01', size: '0.9 MB' }
    ]
  },

  // 5. BEAMS & COLUMNS
  {
    id: 'str-001',
    categoryId: 'structural',
    name: 'Precast Beams & Columns',
    code: 'AOCP-STR',
    description: 'Custom manufactured structural elements for fast-track building construction and boundary walls.',
    features: ['Finish: Fair Faced / Standard', 'Connection: Bolted / Grouted', 'Custom Shapes Available'],
    specs: { type: 'H-Beams, Rectangular', length: 'Up to 12m', reinforcement: 'High Tensile' },
    masFiles: [
      { name: 'MAS-Precast-Structure-Gen.pdf', date: '2025-06-10', size: '3.3 MB' },
      { name: 'QC_Plan_Structural.pdf', date: '2025-06-01', size: '1.5 MB' }
    ]
  }
];