export type SubeMovementType =
  | 'USO'
  | 'INGRESO'
  | 'DEVOLUCION_SALIDA'
  | 'INGRESO_RED_SUBE'
  | 'DEVOLUCION_RED_SUBE'
  | 'CARGA_VIRTUAL'
  | 'INGRESO_SIN_SALIDA';

export interface SubeParsedLine {
  amount: number | null;
  detail: string;
  medio: string;
  tipo: SubeMovementType;
  rawTipo: string;
  fecha: Date;
}

export interface SubePdfResult {
  cardNumber: string;
  cardLast4: string;
  lines: SubeParsedLine[];
}

export interface PairedRocaEntry {
  ingreso: SubeParsedLine;
  devolucion?: SubeParsedLine;
  netAmount: number;
  description: string;
}

export interface RocaPairingResult {
  paired: PairedRocaEntry[];
  standalone: SubeParsedLine[];
  cargaVirtual: SubeParsedLine[];
  skipped: SubeParsedLine[];
}

export interface SubeCreateResult {
  created: number;
  skipped: number;
  warnings: string[];
  transactions: {
    id: string;
    amount: number;
    date: Date;
    description: string;
  }[];
}
