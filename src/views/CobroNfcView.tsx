import React, { useEffect, useState } from 'react';
import { DocType, MerchantProfile, TransactionRecord, ViewRoute } from '../types/payfacil';
import {
  formatCLP,
  generatePseudoHash,
  getChileanTimeOnly,
} from '../utils/chileanFormatters';

interface CobroNfcViewProps {
  merchant: MerchantProfile;
  onCompleteTransaction: (txn: TransactionRecord) => void;
  onNavigate: (route: ViewRoute) => void;
  onNotify: (title: string, message: string, variant?: 'success' | 'error' | 'info') => void;
}

type NfcStatus = 'idle' | 'scanning' | 'detected' | 'timeout';

export const CobroNfcView: React.FC<CobroNfcViewProps> = ({
  merchant,
  onCompleteTransaction,
  onNavigate,
  onNotify,
}) => {
  const [rawAmount, setRawAmount] = useState<number>(12500);
  const [docType, setDocType] = useState<DocType>('afecta');
  const [description, setDescription] = useState<string>('Abarrotes y panadería');
  const [nfcStatus, setNfcStatus] = useState<NfcStatus>('idle');
  const [amountAlert, setAmountAlert] = useState(false);
  const [calibrating, setCalibrating] = useState(false);

  const isReadingNfc = nfcStatus === 'scanning' || nfcStatus === 'detected';

  const netValue = docType === 'exenta' ? rawAmount : Math.round(rawAmount / 1.19);
  const ivaValue = docType === 'exenta' ? 0 : rawAmount - netValue;

  const pressKey = (val: string) => {
    if (isReadingNfc) return;
    let str = rawAmount.toString();
    if (str === '0') {
      if (val === '00' || val === '0') return;
      str = val;
    } else {
      if (str.length >= 8) return;
      str += val;
    }
    setRawAmount(parseInt(str, 10) || 0);
    setAmountAlert(false);
  };

  const backspaceKey = () => {
    if (isReadingNfc) return;
    const str = rawAmount.toString();
    if (str.length <= 1) {
      setRawAmount(0);
    } else {
      setRawAmount(parseInt(str.slice(0, -1), 10) || 0);
    }
  };

  const clearKeypad = () => {
    if (isReadingNfc) return;
    setRawAmount(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key >= '0' && e.key <= '9') {
        pressKey(e.key);
      } else if (e.key === 'Backspace') {
        backspaceKey();
      } else if (e.key === 'Escape') {
        clearKeypad();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const buildTransaction = (status: 'approved' | 'rejected' | 'timeout', amt: number): TransactionRecord => {
    const isEx = docType === 'exenta';
    const neto = isEx ? amt : Math.round(amt / 1.19);
    const iva = isEx ? 0 : amt - neto;
    const numSeq = Math.floor(100000 + Math.random() * 899999);
    const boletaNum = String(Math.floor(4830 + Math.random() * 900)).padStart(7, '0');
    const authNum = String(Math.floor(100000 + Math.random() * 899999));

    return {
      id: `TXN-2026-${numSeq}`,
      boletaNumero: boletaNum,
      amount: amt,
      neto,
      iva,
      isExenta: isEx,
      description: description.trim() || 'Venta presencial de productos',
      status,
      authCode: authNum,
      cardBrand: 'Redcompra Débito',
      cardLast4: '4812',
      timestamp: getChileanTimeOnly(),
      sha256Hash: generatePseudoHash(`${numSeq}-${amt}-${Date.now()}`),
      terminalId: 'NFC-CL-04',
    };
  };

  const initiateNfcPayment = () => {
    if (rawAmount <= 0) {
      setAmountAlert(true);
      return;
    }
    setAmountAlert(false);
    setNfcStatus('scanning');
  };

  const simulateCardTapSuccess = () => {
    const effectiveAmount = rawAmount > 0 ? rawAmount : 12500;
    if (rawAmount <= 0) setRawAmount(12500);
    setAmountAlert(false);
    setNfcStatus('detected');

    setTimeout(() => {
      const txn = buildTransaction('approved', effectiveAmount);
      setNfcStatus('idle');
      onNotify(
        'Pago Aprobado con Éxito',
        `Transbank Sandbox Aut #${txn.authCode} por $${formatCLP(effectiveAmount)} CLP.`,
        'success'
      );
      onCompleteTransaction(txn);
    }, 1200);
  };

  const simulateCardTapError = () => {
    const effectiveAmount = rawAmount > 0 ? rawAmount : 5000;
    if (rawAmount <= 0) setRawAmount(5000);
    setAmountAlert(false);
    setNfcStatus('scanning');

    setTimeout(() => {
      setNfcStatus('timeout');
      onNotify(
        'Error de Lectura NFC',
        'Tarjeta retirada muy rápido (Timeout). Puedes reintentar de inmediato.',
        'error'
      );
    }, 1200);
  };

  const handleCalibrateAntenna = () => {
    setCalibrating(true);
    setTimeout(() => {
      setCalibrating(false);
      onNotify(
        'Antena NFC Calibrada',
        'Frecuencia 13.56 MHz y protocolo ISO/IEC 14443-A/B verificados correctamente.',
        'success'
      );
    }, 800);
  };

  return (
    <div className="w-full px-4 lg:px-8 py-4 flex flex-col gap-6 max-w-[1400px] mx-auto">
      {/* Top Context & Acceptance Criteria Ribbon */}
      <div className="relative overflow-hidden rounded-xl bg-surface-container-high p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-on-primary shrink-0 shadow-md">
              <span className="material-symbols-outlined text-2xl">contactless</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] uppercase tracking-wider text-primary font-bold">
                  Historia de Usuario HU-04.1
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-secondary-container text-on-secondary-container font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-1.5" />
                  Ambiente de Certificación Sandbox
                </span>
                <span className="text-[11px] text-on-surface-variant bg-surface-container-lowest px-2 py-0.5 rounded font-medium">
                  Sprint 2
                </span>
              </div>
              <h1 className="font-display text-[18px] text-on-surface font-bold mt-0.5">
                Captura y Envío de Solicitud de Cobro NFC (Tap-to-Phone)
              </h1>
              <p className="text-[12px] text-on-surface-variant">
                Inicie transacciones sin contacto directamente sobre la antena NFC del dispositivo móvil del comercio. Emisión instantánea de boleta electrónica vinculada al SII.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <div className="flex items-center gap-1.5 bg-surface-container-lowest px-3 py-1.5 rounded-lg shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-secondary text-sm">
                check_circle
              </span>
              <span className="text-[11px] text-on-surface font-medium">Monto &gt; $0</span>
            </div>
            <div className="flex items-center gap-1.5 bg-surface-container-lowest px-3 py-1.5 rounded-lg shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-secondary text-sm">
                check_circle
              </span>
              <span className="text-[11px] text-on-surface font-medium">Antena ISO/IEC 14443</span>
            </div>
            <div className="flex items-center gap-1.5 bg-surface-container-lowest px-3 py-1.5 rounded-lg shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-secondary text-sm">
                check_circle
              </span>
              <span className="text-[11px] text-on-surface font-medium">
                Webpay / Redcompra Sandbox
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column POS Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: POS Terminal Display & Keypad (7 Cols) */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                <span className="text-[12px] text-on-surface font-bold uppercase tracking-wider">
                  Terminal Virtual POS #004
                </span>
              </div>

              <div className="flex items-center bg-surface-container-low p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setDocType('afecta')}
                  className={`px-3 py-1 rounded-md text-[11px] transition-all cursor-pointer whitespace-nowrap ${
                    docType === 'afecta'
                      ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  Boleta Afecta IVA
                </button>
                <button
                  type="button"
                  onClick={() => setDocType('exenta')}
                  className={`px-3 py-1 rounded-md text-[11px] transition-all cursor-pointer whitespace-nowrap ${
                    docType === 'exenta'
                      ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  Boleta Exenta
                </button>
              </div>
            </div>

            {/* Primary Amount Display Box */}
            <div className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="absolute top-2.5 right-3 text-[11px] text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">payments</span>
                <span>Moneda Nacional (CLP)</span>
              </div>
              <span className="text-[12px] text-on-surface-variant uppercase tracking-widest mt-1 font-semibold">
                Total a Cobrar
              </span>
              <div className="flex items-baseline justify-center gap-2 my-1">
                <span className="font-display text-[28px] text-primary font-bold select-none">
                  $
                </span>
                <span className="font-display text-[40px] leading-[48px] text-on-surface font-extrabold tracking-tight tabular-nums select-all">
                  {formatCLP(rawAmount)}
                </span>
                <span className="text-[14px] text-on-surface-variant font-semibold">CLP</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 text-on-surface-variant text-[12px]">
                <span className="tabular-nums">
                  {docType === 'exenta'
                    ? 'Venta Exenta de IVA'
                    : `IVA 19% Incluido ($ ${formatCLP(ivaValue)})`}
                </span>
                <span className="text-outline-variant">•</span>
                <span>Comisión PayFácil 1.49% + IVA</span>
              </div>
            </div>

            {/* Sale Description Input */}
            <div className="flex flex-col gap-1">
              <label
                className="text-[11px] text-on-surface-variant font-medium flex items-center justify-between"
                htmlFor="sale-description"
              >
                <span>Glosa o Detalle de Venta (Opcional - Requerido para Comprobante)</span>
                <span className="text-outline text-[11px]">Máx 40 car.</span>
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-lg">
                  receipt_long
                </span>
                <input
                  id="sale-description"
                  type="text"
                  maxLength={40}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ej. Abarrotes, panadería y bebidas..."
                  className="w-full bg-surface-container-low text-on-surface text-[14px] pl-10 pr-4 py-2.5 rounded-lg outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all placeholder:text-outline"
                />
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="text-[11px] text-on-surface-variant font-medium">
                Montos Frecuentes:
              </span>
              <div className="grid grid-cols-5 gap-2">
                {[1000, 2000, 5000, 10000, 20000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      if (!isReadingNfc) {
                        setRawAmount(amt);
                        setAmountAlert(false);
                      }
                    }}
                    className="py-2 px-1 rounded-lg bg-surface-container-high hover:bg-primary-fixed hover:text-on-primary-fixed text-on-surface text-[11px] font-semibold text-center transition-colors shadow-sm active:scale-95 tabular-nums cursor-pointer"
                  >
                    ${formatCLP(amt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Virtual Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => pressKey(digit)}
                  className="h-14 rounded-xl bg-surface-container hover:bg-surface-container-high active:bg-primary-fixed-dim text-on-surface font-display text-[22px] font-bold transition-all flex items-center justify-center shadow-sm select-none cursor-pointer"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={clearKeypad}
                title="Limpiar todo"
                className="h-14 rounded-xl bg-error-container hover:bg-error/20 text-on-error-container font-display text-[18px] font-bold transition-all flex items-center justify-center shadow-sm active:scale-95 select-none cursor-pointer"
              >
                C
              </button>
              <button
                type="button"
                onClick={() => pressKey('0')}
                className="h-14 rounded-xl bg-surface-container hover:bg-surface-container-high active:bg-primary-fixed-dim text-on-surface font-display text-[22px] font-bold transition-all flex items-center justify-center shadow-sm select-none cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => pressKey('00')}
                className="h-14 rounded-xl bg-surface-container hover:bg-surface-container-high active:bg-primary-fixed-dim text-on-surface font-display text-[18px] font-bold transition-all flex items-center justify-center shadow-sm select-none cursor-pointer"
              >
                00
              </button>
            </div>

            {/* Bottom Row: Delete and Action Trigger */}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={backspaceKey}
                title="Borrar último dígito"
                className="h-14 w-20 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all flex items-center justify-center shadow-sm shrink-0 active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">backspace</span>
              </button>

              <button
                type="button"
                onClick={initiateNfcPayment}
                disabled={rawAmount <= 0}
                className={`h-14 flex-1 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-[14px] font-bold transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer px-4 ${
                  isReadingNfc ? 'opacity-80' : ''
                }`}
              >
                {isReadingNfc ? (
                  <>
                    <span className="material-symbols-outlined text-2xl animate-spin">
                      refresh
                    </span>
                    <span className="truncate">
                      Esperando Tarjeta en Antena (${formatCLP(rawAmount)})...
                    </span>
                  </>
                ) : nfcStatus === 'timeout' ? (
                  <>
                    <span className="material-symbols-outlined text-2xl">restart_alt</span>
                    <span>Reintentar Cobro NFC Tap-to-Phone</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-2xl">contactless</span>
                    <span className="truncate">
                      Preparar Cobro NFC e Iniciar Lectura (Tap-to-Phone)
                    </span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </>
                )}
              </button>
            </div>

            {amountAlert && (
              <p className="text-error text-[11px] text-center font-medium">
                El monto a cobrar debe ser mayor a $0 CLP según criterios de aceptación del Sprint.
              </p>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: Hardware Status, Interactive NFC Reader Target & Simulators (5 Cols) */}
        <section className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-secondary" />
                <span className="font-display text-[18px] text-on-surface font-bold">
                  Antena NFC del Terminal
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-secondary-fixed text-on-secondary-fixed font-semibold">
                {calibrating ? 'Calibrando...' : 'Activo & Calibrado'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="bg-surface-container-low p-2.5 rounded-lg flex flex-col">
                <span className="text-[11px] text-on-surface-variant">Frecuencia RFID</span>
                <span className="text-[12px] text-on-surface font-bold font-mono">13.56 MHz</span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded-lg flex flex-col">
                <span className="text-[11px] text-on-surface-variant">Protocolo EMV</span>
                <span className="text-[12px] text-on-surface font-bold font-mono">
                  ISO/IEC 14443-A/B
                </span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded-lg flex flex-col">
                <span className="text-[11px] text-on-surface-variant">Pasarela Sandbox</span>
                <span className="text-[12px] text-secondary font-bold truncate">
                  Webpay / Redcompra
                </span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded-lg flex flex-col">
                <span className="text-[11px] text-on-surface-variant">Latencia de Red</span>
                <span className="text-[12px] text-on-surface font-bold font-mono">
                  180 ms (Óptimo)
                </span>
              </div>
            </div>
          </div>

          {/* Interactive NFC Tap Visual Card */}
          <div className="relative bg-gradient-to-b from-primary-container to-primary text-on-primary rounded-xl p-6 shadow-md overflow-hidden flex flex-col items-center justify-center text-center min-h-[290px]">
            <div
              className={`absolute w-64 h-64 rounded-full bg-white/5 pointer-events-none ${
                isReadingNfc ? 'animate-ping' : ''
              }`}
            />
            <div className="absolute w-44 h-44 rounded-full bg-white/10 pointer-events-none" />

            <div className="relative z-10 w-24 h-24 rounded-2xl bg-surface-container-lowest/15 backdrop-blur-md flex items-center justify-center shadow-inner mb-4">
              <span
                className={`material-symbols-outlined text-white text-5xl transition-transform duration-300 ${
                  isReadingNfc ? 'scale-125' : ''
                }`}
              >
                contactless
              </span>
            </div>

            <h2 className="relative z-10 font-display text-[18px] text-on-primary font-bold">
              Zona de Contacto Tap-to-Phone
            </h2>

            <p className="relative z-10 text-[12px] text-on-primary-container max-w-xs mt-1">
              {nfcStatus === 'scanning' ? (
                <>
                  <strong className="text-white">¡ACERQUE LA TARJETA AHORA!</strong>
                  <br />
                  Manténgala junto a la cámara trasera por 2 segundos.
                </>
              ) : nfcStatus === 'detected' ? (
                <>
                  <strong className="text-secondary-fixed">Lectura EMV completada</strong>
                  <br />
                  Autorizando operación con pasarela Transbank...
                </>
              ) : nfcStatus === 'timeout' ? (
                'No se completó la lectura. Por favor, vuelva a presionar "Reintentar Cobro" e intente de nuevo.'
              ) : (
                'Indique al cliente que acerque su tarjeta Redcompra, Visa, Mastercard o smartphone con Google Wallet / Apple Pay al reverso de este equipo.'
              )}
            </p>

            <div
              className={`relative z-10 mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold ${
                nfcStatus === 'scanning' || nfcStatus === 'detected'
                  ? 'bg-secondary text-on-secondary shadow-lg'
                  : nfcStatus === 'timeout'
                  ? 'bg-error text-on-error'
                  : 'bg-white/20 backdrop-blur-sm text-on-primary'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-secondary-fixed" />
              <span>
                {nfcStatus === 'scanning'
                  ? `Escaneando chip EMV ($${formatCLP(rawAmount)} CLP)`
                  : nfcStatus === 'detected'
                  ? 'Tarjeta detectada: Redcompra Visa Débito **** 4812'
                  : nfcStatus === 'timeout'
                  ? 'Error: Tarjeta retirada muy rápido (Timeout)'
                  : 'Listo para recibir solicitud'}
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-center gap-4 mt-4 opacity-85">
              <span className="text-[11px] tracking-wider uppercase font-bold text-white/80">
                Redcompra
              </span>
              <span className="text-white/40">•</span>
              <span className="text-[11px] tracking-wider uppercase font-bold text-white/80">
                Visa
              </span>
              <span className="text-white/40">•</span>
              <span className="text-[11px] tracking-wider uppercase font-bold text-white/80">
                Mastercard
              </span>
            </div>
          </div>

          {/* QA / Evaluation Simulators */}
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-on-surface font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-base">science</span>
                Simuladores de Prueba Docente (Sprint 2)
              </span>
              <span className="text-[11px] text-outline font-mono">Sandbox v2.4</span>
            </div>
            <p className="text-[12px] text-on-surface-variant">
              Pruebe el flujo de excepciones y éxitos para validar criterios de aceptación de la HU-04.1 sin necesidad de una tarjeta física:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
              <button
                type="button"
                onClick={simulateCardTapSuccess}
                className="py-2.5 px-3 rounded-lg bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">credit_card</span>
                <span>Simular Tarjeta Acercada (Éxito)</span>
              </button>
              <button
                type="button"
                onClick={simulateCardTapError}
                className="py-2.5 px-3 rounded-lg bg-error-container hover:bg-error/30 text-on-error-container text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">sensors_off</span>
                <span>Simular Timeout / Error NFC</span>
              </button>
            </div>
          </div>

          {/* Security & PCI-DSS Compliance Info Card */}
          <div className="bg-surface-container-high rounded-xl p-4 flex items-start gap-4">
            <span className="material-symbols-outlined text-primary text-2xl shrink-0 mt-0.5">
              lock_person
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[12px] text-on-surface font-bold">
                  Seguridad Criptográfica RNF-02
                </span>
                <span className="text-[10px] bg-primary-fixed text-on-primary-fixed px-1.5 py-0.5 rounded font-semibold">
                  PCI-CPOC
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant mt-1">
                PayFácil SpA nunca almacena el PIN criptográfico ni el PAN completo en el dispositivo. La transacción se procesa tokenizada directamente hacia la red adquirente.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Micro-Merchant Store Details Footer Strip */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 mt-1">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-bold text-base shrink-0">
            {merchant.razonSocial.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[12px] text-on-surface font-bold">{merchant.razonSocial}</span>
              <span className="text-[11px] text-secondary bg-secondary-container px-2 py-0.5 rounded-full font-semibold">
                Boleta Electrónica Activa
              </span>
            </div>
            <span className="text-[12px] text-on-surface-variant">
              RUT: {merchant.rut} • Sucursal Matriz: {merchant.direccion}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCalibrateAntenna}
            className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-[11px] text-on-surface font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">settings_remote</span>
            <span>{calibrating ? 'Calibrando...' : 'Calibrar Antena'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('boletas-sii')}
            className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-[11px] text-on-surface font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">history</span>
            <span>Últimos Cobros</span>
          </button>
        </div>
      </div>
    </div>
  );
};
