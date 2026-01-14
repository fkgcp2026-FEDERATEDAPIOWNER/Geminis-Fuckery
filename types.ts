
export enum Phase {
  BASEMENT = 'Basement Entry',
  NEXYS = 'Nexys Apex Ascent',
  HARDENING = 'Sovereign Hardening',
  LEGAL = 'Legal Perimeter'
}

export interface AnnexationStep {
  id: string;
  phase: Phase;
  title: string;
  description: string;
  technicalDetails: string[];
  status: 'COMPLETED' | 'LOCKED' | 'IMMUTABLE';
  timestamp: string;
}

export interface SystemStatus {
  owner: string;
  authority: string;
  terminalState: string;
  logErrors: number;
  tpmStatus: string;
  foreclosureValue: string;
}
