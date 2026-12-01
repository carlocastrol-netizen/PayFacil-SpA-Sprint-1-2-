export type ViewRoute =
  | 'login'
  | 'registro'
  | 'registro-enviado'
  | 'panel-principal'
  | 'cobro-nfc'
  | 'resultado-pago'
  | 'comprobante-digital'
  | 'boletas-sii'
  | 'liquidaciones-tef'
  | 'datos-comercio';

export type DocType = 'afecta' | 'exenta';

export type TransactionStatus = 'approved' | 'rejected' | 'timeout';

export interface MerchantProfile {
  razonSocial: string;
  rut: string;
  giro: string;
  direccion: string;
  representanteLegal: string;
  email: string;
  telefono: string;
  cuentaDestino: string;
  folioSolicitud: string;
  fechaRegistro: string;
  rubroCode: string;
}

export interface TransactionRecord {
  id: string;
  boletaNumero: string;
  amount: number;
  neto: number;
  iva: number;
  isExenta: boolean;
  description: string;
  status: TransactionStatus;
  authCode: string;
  cardBrand: string;
  cardLast4: string;
  timestamp: string;
  sha256Hash: string;
  terminalId: string;
}

export interface AppToast {
  id: number;
  title: string;
  message: string;
  variant: 'success' | 'error' | 'info';
}
